import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BotonPrincipal } from '../../components/BotonPrincipal';
import { CampoTexto } from '../../components/CampoTexto';
import { colores } from '../../constants/colores';
import { guardarPlatillo } from '../../services/supabase/gastronomiaService';
export function GastronomiaScreen() {
 const [idPlatillo, setIdPlatillo] = useState(''); const [plato, setPlato] = useState(''); const [ciudad, setCiudad] = useState(''); const [cargando, setCargando] = useState(false);
 async function guardar() {
  if (!idPlatillo.trim() || !plato.trim() || !ciudad.trim()) { Alert.alert('Campos incompletos', 'Completa el ID, el plato típico y la ciudad.'); return; }
  setCargando(true); try { await guardarPlatillo({ id_platillo: idPlatillo.trim(), plato_tipico: plato.trim(), ciudad: ciudad.trim() }); Alert.alert('Platillo guardado', 'La información se guardó en Supabase.'); setIdPlatillo(''); setPlato(''); setCiudad(''); } catch (error) { Alert.alert('No se pudo guardar', error instanceof Error ? error.message : 'Intenta nuevamente.'); } finally { setCargando(false); }
 }
 return <ScrollView contentContainerStyle={styles.page}><View style={styles.encabezado}><Text style={styles.emoji}>🍲</Text><Text style={styles.titulo}>Sabores del Ecuador</Text><Text style={styles.sub}>Registra un plato típico y su ciudad.</Text></View><View style={styles.form}><CampoTexto etiqueta="ID del platillo" valor={idPlatillo} onChangeText={setIdPlatillo} placeholder="Identificador" autoCapitalize="none"/><CampoTexto etiqueta="Plato típico" valor={plato} onChangeText={setPlato} placeholder="Nombre del plato"/><CampoTexto etiqueta="Ciudad" valor={ciudad} onChangeText={setCiudad} placeholder="Ciudad de origen"/><BotonPrincipal titulo="Guardar platillo" onPress={guardar} cargando={cargando}/></View></ScrollView>;
}
const styles = StyleSheet.create({ page: { flexGrow: 1, padding: 24, backgroundColor: colores.fondo }, encabezado: { marginBottom: 25 }, emoji: { fontSize: 34 }, titulo: { fontSize: 27, fontWeight: '800', color: colores.texto, marginTop: 8 }, sub: { fontSize: 15, color: colores.secundario, marginTop: 5 }, form: { backgroundColor: colores.blanco, borderRadius: 20, padding: 18, gap: 18, borderWidth: 1, borderColor: colores.borde } });
