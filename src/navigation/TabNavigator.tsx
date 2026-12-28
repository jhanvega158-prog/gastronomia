import React from 'react';
import { Alert } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { GastronomiaScreen } from '../screens/Gastronomia/GastronomiaScreen';
import { CiudadesScreen } from '../screens/Ciudades/CiudadesScreen';
import { cerrarSesion } from '../services/supabase/authService';
import { colores } from '../constants/colores';
import type { TabsParamList } from '../types/navigation';
const Tabs = createBottomTabNavigator<TabsParamList>();
export function TabNavigator() { return <Tabs.Navigator screenOptions={{headerStyle:{backgroundColor:colores.blanco},headerTintColor:colores.texto,tabBarActiveTintColor:colores.verde,tabBarStyle:{height:66,paddingTop:8,paddingBottom:8},tabBarLabelStyle:{fontWeight:'600'}}}><Tabs.Screen name="Gastronomia" component={GastronomiaScreen} options={{title:'Gastronomía',tabBarIcon:({color,size})=><Ionicons name="restaurant-outline" size={size} color={color}/>,headerRight:()=> <Ionicons name="log-out-outline" size={23} color={colores.verde} style={{marginRight:16}} onPress={async()=>{try{await cerrarSesion()}catch(e){Alert.alert('Error',e instanceof Error?e.message:'No se pudo cerrar sesión.')}}}/>}}/><Tabs.Screen name="Ciudades" component={CiudadesScreen} options={{title:'Ciudades',tabBarIcon:({color,size})=><Ionicons name="location-outline" size={size} color={color}/>}}/></Tabs.Navigator>; }
