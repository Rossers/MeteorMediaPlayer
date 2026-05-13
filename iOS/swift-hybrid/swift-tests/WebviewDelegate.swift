//
//  WebviewDelegate.swift
//  swift-tests
//
//  Created by Ash Mishra on 2015-05-15.
//  Copyright (c) 2015 VFS. All rights reserved.
//

import UIKit
import JavaScriptCore

public class WebviewDelegate: NSObject, UIWebViewDelegate {
    
    var navigationHandler = NavigationHandler()
    
    public func webViewDidFinishLoad(webView: UIWebView) {
        
        var context: JSContext = webView.valueForKeyPath("documentView.webView.mainFrame.javaScriptContext") as! JSContext
        
        context.setObject(navigationHandler, forKeyedSubscript: "navigationHandler")
    }
    
}