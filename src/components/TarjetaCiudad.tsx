import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Ciudad } from '../types/ciudad';
import { colores } from '../constants/colores';
const imagenReferencial = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Andes_Mountains_South_America_Photograph_019.JPG/960px-Andes_Mountains_South_America_Photograph_019.JPG';
export function TarjetaCiudad({ ciudad, onPress }: { ciudad: Ciudad; onPress: () => void }) {
 const [errorImagen, setErrorImagen] = useState(false);
 return <Pressable onPress={onPress} style={styles.tarjeta}>
  <View style={styles.contenedorImagen}>{errorImagen ? <View style={styles.fallback}><Ionicons name="image-outline" size={28} color={colores.verde}/></View> : <Image source={{ uri: imagenReferencial }} onError={() => setErrorImagen(true)} resizeMode="cover" style={styles.imagen}/>}<Text style={styles.etiqueta}>Paisaje referencial</Text></View>
  <View style={styles.datos}><Text style={styles.nombre}>{ciudad.nombre}</Text><Text style={styles.provincia}>{ciudad.provincia}</Text></View><Ionicons name="information-circle-outline" size={24} color={colores.azul}/>
 </Pressable>;
}
const styles = StyleSheet.create({ tarjeta: { backgroundColor: colores.blanco, borderRadius: 18, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 13, borderWidth: 1, borderColor: colores.borde }, contenedorImagen: { width: 76, alignItems: 'center' }, imagen: { width: 76, height: 62, borderRadius: 11 }, fallback: { width: 76, height: 62, borderRadius: 11, backgroundColor: '#EAF2EC', alignItems: 'center', justifyContent: 'center' }, etiqueta: { fontSize: 8, color: colores.secundario, marginTop: 3 }, datos: { flex: 1 }, nombre: { fontSize: 17, fontWeight: '700', color: colores.texto }, provincia: { fontSize: 14, color: colores.secundario, marginTop: 4 } });
