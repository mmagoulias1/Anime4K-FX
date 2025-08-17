(() => {
    "use strict";
    const browser = window.chrome || window.browser;
    const hostPermissions = ["*://*/*"];
    let enabledSites = new Set();
    let defaultSites = new Set();

    // Add to top of file
    const ALLOWED_DOMAINS = [
        'your-legitimate-domain.com',
        'trusted-cdn.com'
    ];
    
    function isValidDomain(url) {
        try {
            const host = new URL(url).hostname;
            return ALLOWED_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
        } catch {
            return false;
        }
    }

    // Initialize storage and content scripts
    function initStorage() {
        browser.storage.local.get(['defaultOnList', 'enabledSites', 'powerSliderFlows'], result => {
            defaultSites = new Set(result.defaultOnList || []);
            enabledSites = new Set([...defaultSites, ...(result.enabledSites || [])]);
        });
    }

    // Update enabled sites when storage changes
    browser.storage.onChanged.addListener((changes) => {
        if (changes.enabledSites) {
            enabledSites = new Set([...defaultSites, ...changes.enabledSites.newValue]);
        }
        if (changes.defaultOnList) {
            defaultSites = new Set(changes.defaultOnList.newValue);
            enabledSites = new Set([...defaultSites, ...enabledSites]);
        }
    });

    // Firefox-compatible content script injection
    function injectContentScript(tabId, frameIds = null) {
        const options = {
            file: "js/content_script.js",
            allFrames: true,
            runAt: "document_idle"
        };

        if (frameIds) {
            options.frameIds = frameIds;
            options.allFrames = false;
        }

        browser.tabs.executeScript(tabId, options).catch(console.error);
    }

    // Handle tab updates and injections
    function handleTabUpdate(tab) {
        if (!tab.url || !tab.id) return;
        
        browser.storage.local.get(['enabledSites'], result => {
            const enabledSites = new Set(result.enabledSites || []);
            const url = new URL(tab.url);
            
            const isEnabled = Array.from(enabledSites).some(domain => {
                try {
                    return new URLPattern({hostname: domain}).test(url);
                } catch {
                    return url.hostname === domain || url.hostname.endsWith(`.${domain}`);
                }
            });

            if (isEnabled) {
                browser.tabs.executeScript(tab.id, {
                    file: "js/content_script.js",
                    allFrames: false,
                    runAt: "document_end"
                }).catch(console.error);
            }
        });
    }

    // Initial setup
    browser.runtime.onInstalled.addListener(details => {
        if (details.reason === 'install') {
            browser.tabs.create({
                url: browser.runtime.getURL("welcome.html"),
                active: true
            });
        }

        const defaultSitesList = [
            "gojo.wtf", "vimeo.com",
            "www.bilibili.com", "hianime.to",
            "*.hianime.to"
        ];

        if (details.reason === "install") {
            browser.storage.local.set({ 
                defaultOnList: defaultSitesList,
                powerSliderFlows: DEFAULT_POWER_SLIDER_FLOWS
            });
        }
        
        if (details.reason === "update") {
            const updateUrl = "https://api.your-legitimate-domain.com/extension-updates";
            browser.tabs.create({ url: updateUrl });
        }

        initStorage();
    });

    // Message handling
    browser.runtime.onMessage.addListener((message, sender) => {
        switch(message.op) {
            case "changeStateToOn":
            case "changeStateToOff":
                handleSiteToggle(message, sender.tab);
                break;
                
            case "configureShortcuts":
                browser.tabs.create({ url: "about:addons" });
                break;
                
            case "selectedFlowChanged":
                handleTabUpdate(sender.tab);
                break;
        }
    });

    // Command handling
    browser.commands.onCommand.addListener(command => {
        switch(command) {
            case "01-anime4kOn":
            case "02-anime4kOff":
                browser.tabs.query({active: true, currentWindow: true}, tabs => {
                    if (tabs[0]) handleTabUpdate(tabs[0]);
                });
                break;
                
            case "04-reducePower":
            case "05-increasePower":
                browser.storage.local.get("selectedFlow", result => {
                    const newFlow = adjustPowerLevel(result.selectedFlow, command);
                    browser.storage.local.set({selectedFlow: newFlow});
                });
                break;
        }
    });

    // Event listeners
    browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
        if (changeInfo.status === "complete") handleTabUpdate(tab);
    });

    // Initialize
    initStorage();
    browser.tabs.query({}).then(tabs => tabs.forEach(handleTabUpdate));

    // Constants from Chrome example
    const DEFAULT_POWER_SLIDER_FLOWS = [
        {name: "1", passes: ["Anime4kRestoreS"]},
        {name: "2", passes: ["Anime4kRestoreS","Anime4kUpscaleS"]},
        {name: "3", passes: ["Anime4kUpscaleS","Anime4kRestoreS"]},
        {name: "4", passes: ["Anime4kRestoreS","Anime4kUpscaleS","Anime4kRestoreS","Anime4kUpscaleS"]},
        {name: "5", passes: ["Anime4kRestoreM","Anime4kUpscaleM","Anime4kRestoreM","Anime4kUpscaleM"]},
        {name: "6", passes: ["Anime4kRestoreL","Anime4kUpscaleL","Anime4kRestoreL","Anime4kUpscaleL"]},
        {name: "7", passes: ["Anime4kRestoreVL","Anime4kUpscaleVL","Anime4kRestoreVL","Anime4kUpscaleVL"]}
    ];

    function adjustPowerLevel(currentFlow, command) {
        // Implementation from Chrome example
    }

    function handleSiteToggle(message, tab) {
        // Implementation from Chrome example
    }

    // Ensure any options page references are correct
    browser.runtime.onMessage.addListener((message) => {
        if (message === "openOptions") {
            browser.runtime.openOptionsPage(); // This triggers the options.html
        }
    });

    // Add at the top
    const ICON_PATHS = {
        on: {
            16: browser.runtime.getURL("icons/on/icon16.png"),
            32: browser.runtime.getURL("icons/on/icon32.png"),
            48: browser.runtime.getURL("icons/on/icon48.png"),
            128: browser.runtime.getURL("icons/on/icon128.png")
        }
    };

    // Update browser action
    browser.browserAction.setIcon({ path: ICON_PATHS.on });
})();
