package com.camptrade.app

import android.annotation.SuppressLint
import android.graphics.Color
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.Bundle
import android.view.View
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.ProgressBar
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen

class MainActivity : AppCompatActivity() {
    private lateinit var webView: WebView
    private lateinit var progressBar: ProgressBar
    private lateinit var loadingPanel: View
    private lateinit var offlinePanel: View
    private lateinit var offlineMessage: TextView

    private val startUrl = "https://camp-trade.vercel.app"

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        webView = findViewById(R.id.campTradeWebView)
        progressBar = findViewById(R.id.pageProgress)
        loadingPanel = findViewById(R.id.loadingPanel)
        offlinePanel = findViewById(R.id.offlinePanel)
        offlineMessage = findViewById(R.id.offlineMessage)

        configureWebView()
        configureBackNavigation()

        findViewById<Button>(R.id.retryButton).setOnClickListener {
            loadCampTrade()
        }

        if (savedInstanceState == null) {
            loadCampTrade()
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    private fun configureWebView() {
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            cacheMode = WebSettings.LOAD_DEFAULT
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            loadWithOverviewMode = true
            useWideViewPort = true
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
        }
        webView.setBackgroundColor(Color.WHITE)
        webView.setLayerType(View.LAYER_TYPE_SOFTWARE, null)

        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                progressBar.progress = newProgress
                progressBar.visibility = if (newProgress in 1..99) View.VISIBLE else View.GONE
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun onPageCommitVisible(view: WebView?, url: String?) {
                showWebContent()
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                progressBar.visibility = View.GONE
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                if (request?.isForMainFrame == true) {
                    showOfflineState(error?.description?.toString())
                }
            }

            override fun onReceivedHttpError(
                view: WebView?,
                request: WebResourceRequest?,
                errorResponse: WebResourceResponse?
            ) {
                if (request?.isForMainFrame == true && errorResponse != null) {
                    showOfflineState(
                        getString(
                            R.string.page_load_error,
                            errorResponse.statusCode,
                            errorResponse.reasonPhrase.orEmpty()
                        )
                    )
                }
            }
        }
    }

    private fun configureBackNavigation() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })
    }

    private fun loadCampTrade() {
        showLoadingState()
        webView.loadUrl(startUrl)

        if (!isNetworkAvailable()) {
            showOfflineState(getString(R.string.offline_message))
        }
    }

    private fun showWebContent() {
        loadingPanel.visibility = View.GONE
        offlinePanel.visibility = View.GONE
        webView.visibility = View.VISIBLE
    }

    private fun showOfflineState(message: String?) {
        progressBar.visibility = View.GONE
        loadingPanel.visibility = View.GONE
        webView.visibility = View.GONE
        offlinePanel.visibility = View.VISIBLE
        offlineMessage.text = message.takeUnless { it.isNullOrBlank() } ?: getString(R.string.offline_message)
    }

    private fun showLoadingState() {
        progressBar.visibility = View.VISIBLE
        webView.visibility = View.GONE
        offlinePanel.visibility = View.GONE
        loadingPanel.visibility = View.VISIBLE
    }

    private fun isNetworkAvailable(): Boolean {
        val manager = getSystemService(ConnectivityManager::class.java) ?: return false
        val network = manager.activeNetwork ?: return false
        val capabilities = manager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }
}
