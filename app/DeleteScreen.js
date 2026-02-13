import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function DeleteScreen() {
    const [places, setPlaces] = useState([]);

    const loadData = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem('@places_key');
            if (jsonValue != null) {
                setPlaces(JSON.parse(jsonValue));
            }
        } catch (e) {
            console.error(e);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const deleteItem = async (id) => {
        try {
            // Filter เอาตัวที่จะลบออก
            const newData = places.filter((item) => item.id !== id);
            setPlaces(newData); // อัปเดตหน้าจอทันที
            await AsyncStorage.setItem('@places_key', JSON.stringify(newData)); // บันทึกลงเครื่อง
        } catch (e) {
            console.error(e);
        }
    };

    const confirmDelete = (id) => {
        Alert.alert('ยืนยัน', 'ต้องการลบข้อมูลนี้ใช่หรือไม่?', [
            { text: 'ยกเลิก', style: 'cancel' },
            { text: 'ลบ', style: 'destructive', onPress: () => deleteItem(id) },
        ]);
    };

    const renderItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <Text style={styles.itemText}>{item.title}</Text>
            <TouchableOpacity onPress={() => confirmDelete(item.id)}>
                <Ionicons name="trash-bin" size={24} color="red" />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>เลือกรายการที่ต้องการลบ</Text>
            <FlatList
                data={places}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemText: { fontSize: 16 },
});