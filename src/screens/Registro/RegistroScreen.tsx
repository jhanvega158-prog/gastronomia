import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BotonPrincipal } from '../../components/BotonPrincipal';
import { CampoTexto } from '../../components/CampoTexto';
import { colores } from '../../constants/colores';
import { registrarUsuario } from '../../services/supabase/authService';
import type { AuthStackParamList } from '../../types/navigation';
import { contrasenaValida, correoValido } from '../../utils/validaciones';
type Props = NativeStackScreenProps<AuthStackParamList, 'Registro'>;
export function RegistroScreen({ navigation }: Props) {
 const [correo, setCorreo] = useState(''); const [contrasena, setContrasena] = useState(''); const [confirmacion, setConfirmacion] = useState(''); const [cargando, setCargando] = useState(false);
 async function enviar() {
  if (!correo.trim() || !contrasena || !confirmacion) { Alert.alert('Revisa tus datos', 'Completa todos los campos.'); return; }
  if (!correoValido(correo)) { Alert.alert('Correo inválido', 'Escribe un correo válido.'); return; }
  if (!contrasenaValida(contrasena)) { Alert.alert('Contraseña insegura', 'Usa al menos 6 caracteres.'); return; }
  if (contrasena !== confirmacion) { Alert.alert('Las contraseñas no coinciden', 'Verifica la confirmación.'); return; }
  setCargando(true); try { const resultado = await registrarUsuario(correo.trim(), contrasena); Alert.alert('Cuenta creada', resultado.session ? 'Ya puedes comenzar a explorar.' : 'Revisa tu correo para confirmar la cuenta.', [{ text: 'Aceptar', onPress: () => navigation.navigate('Login') }]); } catch (error) { Alert.alert('No se pudo crear la cuenta', error instanceof Error ? error.message : 'Intenta nuevamente.'); } finally { setCargando(false); }
 }
 return <ScrollView contentContainerStyle={styles.page}><Text style={styles.kicker}>ÚNETE AL VIAJE</Text><Text style={styles.titulo}>Crear cuenta</Text><Text style={styles.sub}>Crea tu cuenta para comenzar a explorar.</Text><CampoTexto etiqueta="Correo electrónico" valor={correo} onChangeText={setCorreo} placeholder="tu@correo.com" keyboardType="email-address" autoCapitalize="none"/><CampoTexto etiqueta="Contraseña" valor={contrasena} onChangeText={setContrasena} placeholder="Mínimo 6 caracteres" secureTextEntry autoCapitalize="none"/><CampoTexto etiqueta="Confirmar contraseña" valor={confirmacion} onChangeText={setConfirmacion} placeholder="Repite tu contraseña" secureTextEntry autoCapitalize="none"/><BotonPrincipal titulo="Crear cuenta" onPress={enviar} cargando={cargando}/><Pressable onPress={() => navigation.navigate('Login')}><Text style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Text></Pressable></ScrollView>;
}
const styles = StyleSheet.create({ page: { flexGrow: 1, justifyContent: 'center', padding: 26, gap: 16, backgroundColor: colores.fondo }, kicker: { fontSize: 12, fontWeight: '800', letterSpacing: 1.5, color: colores.verde }, titulo: { fontSize: 32, fontWeight: '800', color: colores.texto }, sub: { fontSize: 15, color: colores.secundario, marginTop: -10, marginBottom: 10 }, link: { textAlign: 'center', fontSize: 14, color: colores.azul, fontWeight: '600', padding: 8 } });
