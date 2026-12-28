import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colores } from '../constants/colores';
export function Cargando({ mensaje = 'Cargando?' }: { mensaje?: string }) { return <View style={styles.contenedor}><ActivityIndicator size="large" color={colores.verde}/><Text style={styles.texto}>{mensaje}</Text></View>; }
const styles=StyleSheet.create({contenedor:{flex:1,alignItems:'center',justifyContent:'center',gap:14,backgroundColor:colores.fondo},texto:{color:colores.secundario}});
