// Importamos los scripts de Firebase versión 8 (la que estás usando)
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

// Tu configuración exacta de Pidelocal
firebase.initializeApp({
    apiKey: "AIzaSyAoIRl4xoeU4ykgg2cdJNWcLMJWCsnq3no",
    authDomain: "pidelocal-7ac2c.firebaseapp.com",
    projectId: "pidelocal-7ac2c",
    storageBucket: "pidelocal-7ac2c.firebasestorage.app",
    messagingSenderId: "356829889779",
    appId: "1:356829889779:web:1dd6ba2087f4cf5b1a6386"
});

const messaging = firebase.messaging();

// Esta es la función que "despierta" y dibuja la notificación cuando la app está cerrada
messaging.onBackgroundMessage(function(payload) {
    console.log('[firebase-messaging-sw.js] Mensaje recibido en segundo plano ', payload);
    
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/logo-puga.png' // Usamos tu logo para la notificación
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});