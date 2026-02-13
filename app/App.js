import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // ข้อ 8: ใช้ไอคอน

// Import หน้าจอต่างๆ (แยกไฟล์ตามข้อ 5)
import HomeScreen from './HomeScreen';
import AddScreen from './AddScreen';
import DeleteScreen from './DeleteScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    return (

        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Add') {
                        iconName = focused ? 'add-circle' : 'add-circle-outline';
                    } else if (route.name === 'Delete') {
                        iconName = focused ? 'trash' : 'trash-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: 'blue',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'รายการสัตว์เลี้ยง' }} />
            <Tab.Screen name="Add" component={AddScreen} options={{ title: 'เพิ่มสัตว์' }} />
            <Tab.Screen name="Delete" component={DeleteScreen} options={{ title: 'ลบเนื้อหา' }} />
        </Tab.Navigator>

    );
}