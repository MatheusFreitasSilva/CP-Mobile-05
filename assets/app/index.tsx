import { useState, useEffect } from 'react';
import { auth } from '../services/FirebaseConfig';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const [emailFocused, setEmailFocused] = useState(false);
    const [senhaFocused, setSenhaFocused] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const VerificarUsuarioLogado = async () => {
            try {
                const usuarioSalvo = await AsyncStorage.getItem('@user');
                if (usuarioSalvo) {
                    router.push('/home');
                }
            } catch (error) {
                console.log('Erro ao verificar login: ', error);
            }
        };

        VerificarUsuarioLogado();
    }, []);

    const realizarLogin = () => {
        signInWithEmailAndPassword(auth, email, senha)
        .then(async(userCredential) => {
            const user = userCredential.user;

            await AsyncStorage.setItem('@user', JSON.stringify(user));
            router.push('/home');
        })
        .catch((error) =>{
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorMessage)
        });
    };
    

}