(() => {
    const widgetId = "bp-web-widget";
    const widgetInstances = {};

    function getContainerId(id) {
        return id ? `${id}-container` : widgetId;
    }

    function getWidgetId(id) {
        return id || "bp-widget";
    }

    function createHTMLElement(tag, parentSelector, attributes = {}) {
        const element = document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => element[key] = value);

        const parentElement = document.querySelector(parentSelector);
        if (!parentElement) {
            throw new Error(`No element corresponds to ${parentSelector}`);
        }

        parentElement.appendChild(element);
        return element;
    }

    function generateEncryptionKey(clientId) {
        const keyStorageKey = `bp-chat-key-${clientId}`;
        let encryptionKey = localStorage.getItem(keyStorageKey);

        if (!encryptionKey) {
            encryptionKey = Array.from({ length: 32 }, () =>
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
                    .charAt(Math.floor(Math.random() * 62))
            ).join("");

            localStorage.setItem(keyStorageKey, encryptionKey);
        }

        return encodeURIComponent(JSON.stringify({
            config: Object.assign({}, t, { encryptionKey })
        }));
    }

    function generateIFrameHTML(chatId, options) {
        const encodedOptions = generateEncryptionKey(options.clientId);
        const encodedBotDescription = encodeURIComponent(options.botConversationDescription || options.botName || "Chatbot");
        const iframeSource = `${widgetId}/index.html?options=${encodedOptions}`;

        return `<iframe id="${getWidgetId(options.chatId)}" title="${encodedBotDescription}" frameborder="0" src="${iframeSource}" class="bp-widget-web"/>`;
    }

    function createProxy(chatId, targetObject) {
        return new Proxy(targetObject, {
            get: (target, prop) => target[prop] ? target[prop] : 
                prop === "iframeWindow" ?
                    () => { console.warn(`No webchat with id ${chatId} has been initialized. \n Please use window.botpressWebChat.init first.`) } :
                prop === "eventListener" ?
                    { handler: () => { }, types: [] } :
                    undefined,
            set: (target, prop, value) => (target[prop] = value, true)
        });
    }

    function getWidgetInstance(chatId) {
        return widgetInstances[chatId = chatId || widgetId];
    }

    function handleMessage({ data: event }) {
        if (!event || typeof event.type !== "string" || typeof event.chatId !== "string") {
            return;
        }

        if (event.type === "UI.RESIZE") {
            const width = typeof event.value === "number" ? event.value + "px" : event.value;
            getContainerId(event.chatId).style.width = width;
        }

        if (event.type === "UI.SET-CLASS") {
            getContainerId(event.chatId).setAttribute("class", event.value);
        }

        const widgetInstance = getWidgetInstance(event.chatId);

        if (widgetInstance &&
            widgetInstance.eventListener.topics &&
            widgetInstance.eventListener.topics.some(topic => topic === "*" || topic === event.type)
        ) {
            widgetInstance.eventListener.handler.call(widgetInstance, event);
        }
    }

    window.addEventListener("message", handleMessage);

    window.botpressWebChat = {
        init: function (options, targetElement = "body") {
            options.chatId = options.chatId || widgetId;
            const hostUrl = options.hostUrl || "";
            createHTMLElement("link", "head", { rel: "stylesheet", href: `${hostUrl}/inject.css` });

            const iframeHTML = generateIFrameHTML(options.chatId, options);
            const containerId = getContainerId(options.chatId);
            const widgetId = getWidgetId(options.chatId);

            createHTMLElement("div", targetElement, { id: containerId, innerHTML: iframeHTML });

            const iframeWindow = getContainerId(options.chatId).contentWindow;
            const proxyTarget = { iframeWindow };

            widgetInstances[options.chatId] ?
                Object.assign(widgetInstances[options.chatId], createProxy(options.chatId, proxyTarget)) :
                widgetInstances[options.chatId] = createProxy(options.chatId, proxyTarget);
        },

        configure: function (config, targetChatId) {
            getWidgetInstance(targetChatId).iframeWindow.postMessage({
                action: "configure",
                payload: config
            }, "*");
        },

        sendEvent: function (event, targetChatId) {
            getWidgetInstance(targetChatId).iframeWindow.postMessage({
                action: "event",
                payload: event
            }, "*");
        },

        mergeConfig: function (config, targetChatId) {
            getWidgetInstance(targetChatId).iframeWindow.postMessage({
                action: "mergeConfig",
                payload: config
            }, "*");
        },

        sendPayload: function (payload, targetChatId) {
            getWidgetInstance(targetChatId).iframeWindow.postMessage({
                action: "sendPayload",
                payload: payload
            }, "*");
        },

        onEvent: function (eventHandler, topics = [], targetChatId) {
            if (typeof eventHandler !== "function") {
                throw new Error("EventHandler is not a function, please provide a function");
            }

            if (!Array.isArray(topics)) {
                throw new Error("Topics should be an array of supported event types");
            }

            const listenerConfig = {
                eventListener: {
                    handler: eventHandler,
                    topics: topics
                }
            };

            widgetInstances[targetChatId = targetChatId || widgetId] ?
                Object.assign(widgetInstances[targetChatId], listenerConfig) :
                widgetInstances[targetChatId] = createProxy(targetChatId, listenerConfig);
        }
    };
})();
