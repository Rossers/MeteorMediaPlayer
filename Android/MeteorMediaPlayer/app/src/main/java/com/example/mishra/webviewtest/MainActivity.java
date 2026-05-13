package com.example.mishra.webviewtest;
import android.support.v7.app.ActionBarActivity;
import android.os.Bundle;
import android.support.v7.internal.view.menu.ListMenuItemView;
import android.view.Menu;
import android.view.MenuItem;
import android.view.View;
import android.webkit.WebView;
import android.widget.ListView;
import android.widget.Toast;

public class MainActivity extends ActionBarActivity {

    private WebView _webview;
    public View menu;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        _webview = (WebView) findViewById(R.id.webView);
        _webview.getSettings().setLoadWithOverviewMode(true);
        _webview.getSettings().setUseWideViewPort(false);
        menu = findViewById(R.id.menu);
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        // Inflate the menu; this adds items to the action bar if it is present.
        getMenuInflater().inflate(R.menu.menu_main, menu);
        return true;
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        // Handle action bar item clicks here. The action bar will
        // automatically handle clicks on the Home/Up button, so long
        // as you specify a parent activity in AndroidManifest.xml.
        int id = item.getItemId();
        //noinspection SimplifiableIfStatement
        if (id == R.id.action_settings) {
            return true;
        }
        return super.onOptionsItemSelected(item);
    }

    @Override
    protected void onResume() {
        super.onResume();
        _webview.clearCache(true); // Remove this line for commercial product. We want a cache.
        _webview.getSettings().setJavaScriptEnabled(true);
        //WebView.setWebContentsDebuggingEnabled(true);

        _webview.loadUrl("http://pg201.vfs.local/MediaPlayer/");
        _webview.addJavascriptInterface(new NavigationHandler(), "navHandler");

        _webview.loadUrl("javascript:function showMenu(){navHandler.showMenu();}");
        _webview.loadUrl("javascript:function hideMenu(){navHandler.hideMenu();}");


        Toast.makeText(getApplicationContext(), "msg msg", Toast.LENGTH_SHORT).show();
    }
}