import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

const TabLayout = () => {

    const { colors } = useTheme();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    borderTopWidth: 1,
                    height: 100,
                    paddingBottom: 30,
                }
            }}>

            <Tabs.Screen
                name='index'
                options={{
                    title: "Todos",
                    tabBarIcon: ({ size, color }) => (
                        <Ionicons name='flash-outline' size={size} color={color} />
                    )
                }}
            />

            <Tabs.Screen
                name='settings'
                options={{
                    title: "Settings",
                    tabBarIcon: ({ size, color }) => (
                        <Ionicons name='settings' size={size} color={color} />
                    )

                }}
            />
        </Tabs>
    )
}

export default TabLayout