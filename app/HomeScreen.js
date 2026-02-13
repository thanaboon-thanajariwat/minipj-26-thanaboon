import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native'; // เพื่อโหลดข้อมูลใหม่เมื่อเข้าหน้านี้

export default function HomeScreen() {
    const [places, setPlaces] = useState([]);

    // ฟังก์ชันดึงข้อมูลจาก Storage
    const loadData = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem('@places_key');
            if (jsonValue != null) {
                setPlaces(JSON.parse(jsonValue));
            }
        } catch (e) {
            console.error("Error loading data", e);
        }
    };

    // เรียกใช้เมื่อหน้านี้ถูกโฟกัส (เปิดเข้ามา)
    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            {/* ข้อ 7: แสดงรูปภาพจากลิงก์ */}
            <Image source={{ uri: item.imageUri }} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {places.length === 0 ? (
                <Text style={styles.emptyText}>ไม่มีข้อมูล กรุณาเพิ่มข้อมูล</Text>
            ) : (
                // ข้อ 6: ใช้ FlatList
                <FlatList
                    data={places}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                />
            )}
        </View>
    );
}

// ข้อ 9: ตกแต่งให้สวยงาม
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f0f0', padding: 10 },
    card: {
        backgroundColor: 'white',
        borderRadius: 10,
        marginBottom: 15,
        overflow: 'hidden',
        elevation: 3, // เงาสำหรับ Android
        shadowColor: '#000', // เงาสำหรับ iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
    },
    image: { width: '100%', height: 200 },
    textContainer: { padding: 15 },
    title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
    description: { fontSize: 14, color: '#666' },
    emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#aaa' },
});