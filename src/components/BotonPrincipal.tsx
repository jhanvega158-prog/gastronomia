import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colores } from '../constants/colores';
type Props = { titulo: string; onPress: () => void; secundario?: boolean; cargando?: boolean };
export function BotonPrincipal({ titulo, onPress, secundario = false, cargando = false }: Props) { return <Pressable accessibilityRole="button" disabled={cargando} onPress={onPress} style={({ pressed }) => [styles.boton, secundario && styles.secundario, pressed && styles.presionado]}>{cargando ? <ActivityIndicator color={secundario ? colores.verde : colores.blanco}/> : <Text style={[styles.texto, secundario && styles.textoSecundario]}>{titulo}</Text>}</Pressable>; }
const styles = StyleSheet.create({ boton:{minHeight:52,borderRadius:16,backgroundColor:colores.verde,alignItems:'center',justifyContent:'center',paddingHorizontal:20}, secundario:{backgroundColor:colores.blanco,borderWidth:1,borderColor:colores.verde},presionado:{opacity:0.82},texto:{color:colores.blanco,fontSize:16,fontWeight:'700'},textoSecundario:{color:colores.verde} });
