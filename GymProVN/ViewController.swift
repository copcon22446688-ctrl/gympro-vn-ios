import UIKit
import WebKit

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
        view.backgroundColor = UIColor(red: 0.957, green: 0.961, blue: 0.969, alpha: 1.0) // #F4F5F7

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

        view.addSubview(wv)
        NSLayoutConstraint.activate([
            wv.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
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
                "<html><body style='font-family:-apple-system;padding:32px'><h2>Khong the tai du lieu GymPro VN</h2></body></html>",
                baseURL: nil
            )
            return
        }

        // Inline local CSS & JS while using a stable HTTPS baseURL so:
        // 1) localStorage persists permanently across iOS launches & updates
        // 2) YouTube embedded tutorials receive a valid HTTPS Referer header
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

    // MARK: - WKScriptMessageHandler
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "iosBridge",
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else { return }

        switch action {
        case "openExternalUrl":
            if let urlStr = body["url"] as? String, let url = URL(string: urlStr) {
                UIApplication.shared.open(url, options: [:], completionHandler: nil)
            }
        case "vibrate":
            let generator = UIImpactFeedbackGenerator(style: .medium)
            generator.prepare()
            generator.impactOccurred()
        case "themeChanged":
            let theme = (body["theme"] as? String) ?? "light"
            isDarkMode = (theme == "dark")
            view.backgroundColor = isDarkMode
                ? UIColor(red: 0.086, green: 0.102, blue: 0.125, alpha: 1.0) // #161A20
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
        let host = url.host ?? ""
        if host == "gympro.vn"
            || host.hasSuffix("youtube.com")
            || host.hasSuffix("youtube-nocookie.com")
            || host.hasSuffix("youtu.be")
            || host.hasSuffix("googlevideo.com")
            || host.hasSuffix("ytimg.com")
            || host.hasSuffix("fonts.googleapis.com")
            || host.hasSuffix("fonts.gstatic.com")
            || url.scheme == "about" {
            decisionHandler(.allow)
            return
        }
        if navigationAction.navigationType == .linkActivated {
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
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
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
        }
        return nil
    }
}
