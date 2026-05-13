package com.example.mishra.webviewtest;

import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;

import java.io.Console;

public class NavigationHandler {
    @JavascriptInterface
    public void clicked() { System.out.println("navigation clicked"); }

    public void showMenu() {
        Log.i("tag", "show Menu");

    }

    public void hideMenu() {
        Log.i("tag", "hide Menu");
    }
}
