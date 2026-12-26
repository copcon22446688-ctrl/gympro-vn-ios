import UIKit
import WebKit
import SafariServices

final class ViewController: UIViewController, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {

    private var webView: WKWebView!
    private var isDarkMode = false

    override var preferredStatusBarStyle: UIStatusBarStyle {
        if #available(iOS 13.0, *) {
            return isDarkMode ? .lightContent : .darkContent
        }
        return .default
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor.white

        let contentController = WKUserContentController()
        contentController.add(self, name: "iosBridge")

        let config = WKWebViewConfiguration()
        config.userContentController = contentController
        config.allowsInlineMediaPlayback = true
        config.allowsPictureInPictureMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default()

        let wv = WKWebView(frame: .zero, configuration: config)
        wv.translatesAutoresizingMaskIntoConstraints = false
        wv.navigationDelegate = self
        wv.uiDelegate = self
        wv.isOpaque = false
        wv.backgroundColor = .clear
        wv.scrollView.backgroundColor = .clear
        wv.scrollView.bounces = false
        wv.scrollView.contentInsetAdjustmentBehavior = .never
        self.webView = wv

        // Pin edge-to-edge full screen; CSS env(safe-area-inset-top/bottom) handles Notch, Dynamic Island & Home Indicator
        view.addSubview(wv)
        NSLayoutConstraint.activate([
            wv.topAnchor.constraint(equalTo: view.topAnchor),
            wv.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            wv.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            wv.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])

        loadBundledApp()
    }

    private func loadBundledApp() {
        guard let htmlUrl = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www"),
              var html = try? String(contentsOf: htmlUrl, encoding: .utf8) else {
            webView.loadHTMLString(
                "<html><body style='font-family:-apple-system;padding:64px 24px'><h2>Khong the tai du lieu GymPro VN</h2></body></html>",
                baseURL: nil
            )
            return
        }

        if let cssUrl = Bundle.main.url(forResource: "styles", withExtension: "css", subdirectory: "www"),
           let css = try? String(contentsOf: cssUrl, encoding: .utf8) {
            html = html.replacingOccurrences(
                of: "<link rel=\"stylesheet\" href=\"styles.css\" />",
                with: "<style>\n\(css)\n</style>"
            )
        }

        let scripts = ["data-exercises", "data-foods", "app"]
        for name in scripts {
            if let jsUrl = Bundle.main.url(forResource: name, withExtension: "js", subdirectory: "www"),
               let js = try? String(contentsOf: jsUrl, encoding: .utf8) {
                html = html.replacingOccurrences(
                    of: "<script src=\"\(name).js\"></script>",
                    with: "<script>\n\(js)\n</script>"
                )
            }
        }

        webView.loadHTMLString(html, baseURL: URL(string: "https://gympro.vn/"))
    }

    private func presentInAppVideo(videoId: String, fallbackUrl: String?) {
        let targetStr = !videoId.isEmpty
            ? "https://m.youtube.com/watch?v=\(videoId)"
            : (fallbackUrl ?? "")
        guard let url = URL(string: targetStr) else { return }

        let sfConfig = SFSafariViewController.Configuration()
        sfConfig.entersReaderIfAvailable = false
        sfConfig.barCollapsingEnabled = true

        let safariVC = SFSafariViewController(url: url, configuration: sfConfig)
        safariVC.preferredBarTintColor = isDarkMode
            ? UIColor(red: 0.086, green: 0.102, blue: 0.125, alpha: 1.0)
            : UIColor.white
        safariVC.preferredControlTintColor = UIColor(red: 0.918, green: 0.345, blue: 0.047, alpha: 1.0)
        safariVC.dismissButtonStyle = .close
        safariVC.modalPresentationStyle = .fullScreen
        present(safariVC, animated: true, completion: nil)
    }

    private func openExternal(_ urlStr: String) {
        // If it's a YouTube watch link, prefer opening the native YouTube app if installed
        if let comps = URLComponents(string: urlStr),
           let host = comps.host,
           host.contains("youtube.com"),
           let vid = comps.queryItems?.first(where: { $0.name == "v" })?.value,
           let appUrl = URL(string: "youtube://watch?v=\(vid)"),
           UIApplication.shared.canOpenURL(appUrl) {
            UIApplication.shared.open(appUrl, options: [:], completionHandler: nil)
            return
        }
        if let url = URL(string: urlStr) {
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
        }
    }

    // MARK: - WKScriptMessageHandler
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "iosBridge",
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else { return }

        switch action {
        case "playVideo":
            let videoId = (body["videoId"] as? String) ?? ""
            let fallbackUrl = body["url"] as? String
            presentInAppVideo(videoId: videoId, fallbackUrl: fallbackUrl)
        case "openExternalUrl":
            if let urlStr = body["url"] as? String {
                openExternal(urlStr)
            }
        case "vibrate":
            let generator = UIImpactFeedbackGenerator(style: .medium)
            generator.prepare()
            generator.impactOccurred()
        case "themeChanged":
            let theme = (body["theme"] as? String) ?? "light"
            isDarkMode = (theme == "dark")
            view.backgroundColor = isDarkMode
                ? UIColor(red: 0.086, green: 0.102, blue: 0.125, alpha: 1.0)
                : UIColor.white
            setNeedsStatusBarAppearanceUpdate()
        default:
            break
        }
    }

    // MARK: - WKNavigationDelegate
    func webView(
        _ webView: WKWebView,
        decidePolicyFor navigationAction: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.allow)
            return
        }
        if navigationAction.navigationType == .linkActivated {
            openExternal(url.absoluteString)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    // MARK: - WKUIDelegate (handles target="_blank")
    func webView(
        _ webView: WKWebView,
        createWebViewWith configuration: WKWebViewConfiguration,
        for navigationAction: WKNavigationAction,
        windowFeatures: WKWindowFeatures
    ) -> WKWebView? {
        if let url = navigationAction.request.url {
            openExternal(url.absoluteString)
        }
        return nil
    }
}
