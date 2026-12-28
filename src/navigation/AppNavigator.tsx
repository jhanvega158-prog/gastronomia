import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { colores } from '../constants/colores';
import { AuthNavigator } from './AuthNavigator';
import { TabNavigator } from './TabNavigator';
export function AppNavigator() { const { session, cargando } = useAuth(); if (cargando) return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:colores.fondo}}><ActivityIndicator color={colores.verde}/></View>; return session ? <TabNavigator/> : <AuthNavigator/>; }
