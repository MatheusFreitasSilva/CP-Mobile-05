import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/FirebaseConfig'; 
import { useRouter } from 'expo-router';

export default function CadastrarUsuario(){
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState(''); 

    const [nomeFocused, setNomeFocused] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [senhaFocused, setSenhaFocused] = useState(false);

    const router = useRouter();


    const cadastrar = () => {
    createUserWithEmailAndPassword(auth, email, senha)
        .then((userCredential) => {
            // Signed Out
            const user = userCredential.user;
            console.log(user)
            router.push('/home');
        })
    }
}
  