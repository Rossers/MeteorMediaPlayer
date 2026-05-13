//
//  NavigationHandler.swift
//  swift-tests
//
//  Created by Ash Mishra on 2015-05-15.
//  Copyright (c) 2015 VFS. All rights reserved.
//

import UIKit
import JavaScriptCore

@objc protocol NavigationHandlerJS: JSExport {
    func clicked()
}

public class NavigationHandler: NSObject, NavigationHandlerJS {
    
    func clicked() {
        println("clicked");
    }

}
