import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function AddScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState('');
  const navigation = useNavigation();

  const saveData = async () => {
    if (!title || !imageUri) {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกชื่อและลิงก์รูปภาพ');
      return;
    }

    try {
      // 1. ดึงข้อมูลเก่ามาก่อน
      const existingData = await AsyncStorage.getItem('@places_key');
      let newPlaces = existingData ? JSON.parse(existingData) : [];

      // 2. สร้างข้อมูลใหม่ (ข้อ 1: หัวข้อข้อมูล)
      const newItem = {
        id: Date.now().toString(), // สร้าง ID ไม่ซ้ำ
        title: title,
        description: description,
        imageUri: imageUri, // ข้อ 7: เก็บลิงก์ภาพ
      };

      // 3. รวมและบันทึกกลับไป
      newPlaces.push(newItem);
      await AsyncStorage.setItem('@places_key', JSON.stringify(newPlaces));

      // 4. ล้างค่าและแจ้งเตือน
      setTitle('');
      setDescription('');
      setImageUri('');
      Alert.alert('สำเร็จ', 'บันทึกข้อมูลเรียบร้อย');
      navigation.navigate('Home'); // กลับไปหน้าแรก

    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>ชื่อสัตว์:</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="ชื่อสัตว์" />

      <Text style={styles.label}>รายละเอียดสัตว์:</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="รายละเอียด อื่นๆ" />

      <Text style={styles.label}>ลิงก์รูปภาพ (URL):</Text>
      <TextInput style={styles.input} value={imageUri} onChangeText={setImageUri} placeholder="กรุณากรอกลิงค์ URL" />

      <TouchableOpacity style={styles.button} onPress={saveData}>
        <Text style={styles.buttonText}>บันทึกข้อมูล</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 16, marginBottom: 5, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});