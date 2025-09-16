import React from 'react';
import { Button, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function ScreenHome(){
    const router = useRouter();

    const realizarLogoff = async () => {
        await AsyncStorage.removeItem('@User');
        router.push('/');
    };
    
    return(
        <>
            <Text>Tela Inicial</Text>
            <Button title='Sair' onPress={realizarLogoff}/>
        </>
    )
}