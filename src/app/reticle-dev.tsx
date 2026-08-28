'use client';
import { useEffect } from 'react';
import { usePostStore } from '@/store/post';
import { useNotificationStore } from '@/store/notifications';
import { useThemeStore } from '@/store/theme';

export function ReticleDev() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;
    void import('@reticlehq/react').then(
      ({ reticle, install, registerCapabilities, registerStore }) => {
        install();
        const token = process.env.NEXT_PUBLIC_RETICLE_TOKEN;
        reticle.connect(token ? { token } : {});

        registerStore('post', usePostStore);
        registerStore('notifications', useNotificationStore);
        registerStore('theme', useThemeStore);

        registerCapabilities({
          testids: [
            'login-form',
            'login-email-input',
            'login-password-input',
            'login-submit',
            'login-google',
            'register-form',
            'register-name-input',
            'register-email-input',
            'register-password-input',
            'register-submit',
            'header-login',
            'header-register',
            'sidebar-nav',
            'sidebar-nav-dashboard',
            'sidebar-nav-create-post',
            'sidebar-nav-calendar',
            'sidebar-nav-analytics',
            'sidebar-nav-agent',
            'sidebar-nav-inbox',
            'sidebar-nav-accounts',
            'sidebar-nav-settings',
            'sidebar-nav-admin',
            'sidebar-nav-developer',
            'theme-toggle',
            'post-prev-step',
            'post-next-step',
            'post-publish',
            'post-cancel',
          ],
          signals: [
            'auth:login',
            'auth:login:success',
            'auth:login:error',
            'auth:login:google',
            'auth:logout',
            'auth:register',
            'auth:register:success',
            'auth:register:error',
            'post:publish',
            'post:publish:success',
            'post:publish:error',
            'post:created',
            'theme:toggle',
          ],
          stores: ['post', 'notifications', 'theme'],
        });
      },
    );
  }, []);
  return null;
}
