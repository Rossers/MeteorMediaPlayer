//
//  ViewController.swift
//  swift-tests
//
//  Created by Ash Mishra on 2015-05-15.
//  Copyright (c) 2015 VFS. All rights reserved.
//

import UIKit

class ViewController: UIViewController {

    @IBOutlet weak var webview: UIWebView!

    var webviewDelegate = WebviewDelegate()
    
    override func viewDidLoad() {
        super.viewDidLoad()
        
        self.webview.scalesPageToFit = true
        self.webview.delegate = webviewDelegate
    }
    
    override func viewWillAppear(animated: Bool) {
        super.viewWillAppear(animated)
        
        var filePath = NSBundle.mainBundle().pathForResource("example", ofType: "html")
        self.webview.loadRequest(NSURLRequest(URL: NSURL(fileURLWithPath: filePath!)!))
        
    }

}

