import React from 'react';
import { TextInput, Text, View, StyleSheet } from 'react-native';
import { colores } from '../constants/colores';
type Props = { etiqueta: string; valor: string; onChangeText: (texto: string) => void; placeholder?: string; secureTextEntry?: boolean; keyboardType?: 'default' | 'email-address' | 'numeric'; autoCapitalize?: 'none' | 'sentences' | 'words' };
export function CampoTexto({ etiqueta, valor, onChangeText, placeholder, secureTextEntry, keyboardType = 'default', autoCapitalize = 'sentences' }: Props) { return <View style={styles.contenedor}><Text style={styles.etiqueta}>{etiqueta}</Text><TextInput value={valor} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#8A9A91" secureTextEntry={secureTextEntry} keyboardType={keyboardType} autoCapitalize={autoCapitalize} style={styles.input}/></View>; }
const styles = StyleSheet.create({ contenedor:{gap:8},etiqueta:{fontSize:14,fontWeight:'600',color:colores.texto},input:{height:52,borderWidth:1,borderColor:colores.borde,borderRadius:14,paddingHorizontal:15,color:colores.texto,backgroundColor:colores.blanco,fontSize:16} });
