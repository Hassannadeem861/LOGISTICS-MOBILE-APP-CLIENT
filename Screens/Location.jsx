import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { showToast } from "../Components/showToast.jsx";
import { useSelector } from 'react-redux';

const Location = ({ navigation }) => {
    const [selectedValue, setSelectedValue] = useState("");

    const loading = useSelector((state) => state.werehouse.loading) // ✅ Location from redux
    const location = useSelector((state) => state.werehouse.list) // ✅ Warehouses from redux

    // console.log("location: ", location);
    

    useEffect(() => {
        if (selectedValue) {
            showToast("success", "Location selected", "GetIn successfully");
            navigation.navigate("GateIn");
        }
    }, [selectedValue])

    if (loading) {
        return (
            <View style={[styles.center, styles.container]}>
                <ActivityIndicator size="large" color="#4A6FA5" />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Select Warehouse</Text>
                <Text style={styles.subtitle}>Choose your preferred location</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Select a Location</Text>

                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={selectedValue}
                        onValueChange={(itemValue) => setSelectedValue(itemValue)}
                        style={styles.picker}
                        dropdownIconColor="#4A6FA5"
                        mode="dropdown"
                    >
                        <Picker.Item
                            label="-- Please Select --"
                            value=""
                            style={styles.placeholderText}
                        />
                        {location.map((item) => (
                            <Picker.Item
                                key={item.id}
                                label={item.name}
                                value={item.id}
                                style={styles.pickerItem}
                            />
                        ))}
                    </Picker>
                </View>

                {selectedValue ? (
                    <View style={styles.selectedContainer}>
                        <Text style={styles.selectedLabel}>You've selected: {selectedValue}</Text>
                        {/* <Text style={styles.selectedValue}>
                            {locations.find(item => item.id.toString() === selectedValue)?.title}
                        </Text> */}
                    </View>
                ) : null}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F7FA',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        marginBottom: 30,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#2C3E50',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#7F8C8D',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#34495E',
        marginBottom: 15,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#D5D8DC',
        borderRadius: 8,
        marginBottom: 20,
        overflow: 'hidden',
    },
    picker: {
        width: '100%',
        color: '#2C3E50',
    },
    pickerItem: {
        fontSize: Platform.OS === 'ios' ? 16 : 14,
    },
    placeholderText: {
        color: '#95A5A6',
    },
    selectedContainer: {
        backgroundColor: '#EBF5FB',
        padding: 15,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#4A6FA5',
    },
    selectedLabel: {
        fontSize: 14,
        color: '#7F8C8D',
        marginBottom: 5,
    },
    selectedValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2C3E50',
    },
    loadingText: {
        marginTop: 10,
        color: '#4A6FA5',
    },
    errorText: {
        color: '#E74C3C',
        fontSize: 16,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});

export default Location;