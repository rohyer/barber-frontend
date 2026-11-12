import { useState } from 'react';

import { useSession } from '@/entities/session';
import { ApiError } from '@/shared/api/apiError';
import { notify } from '@/shared/lib';

import { authLoginUser } from '../api/authLoginUser';
import type { Credentials } from './authLogin.type';

export function useAuthLogin() {
    const [isLoginLoading, setIsLoginLoading] = useState(false);

    const { setUser } = useSession();

    const login = async (credentials: Credentials) => {
        setIsLoginLoading(true);

        try {
            const response = await authLoginUser(credentials);

            setIsLoginLoading(false);

            setUser(response);
        
            return true;
        } catch(error) {
            if (error instanceof ApiError)
                notify({ message: error.message, type: 'error' });

            notify({ message: 'E-mail ou senha inválidos.', type: 'error' });

            return false;
        } finally {
            setIsLoginLoading(false);
        }
    };

    return { login, isLoginLoading };
}