import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button, Card, Appbar, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { useProgressStore } from '../../store/useProgressStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { convertWeightForDisplay, convertWeightToKg } from '../../utils/unitConversion';
import { todayISO } from '../../utils/dateHelpers';
import { spacing } from '../../constants/spacing';

export function BodyMeasurementsScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const measurements = useProgressStore((s) => s.measurements);
  const addMeasurement = useProgressStore((s) => s.addMeasurement);
  const deleteMeasurement = useProgressStore((s) => s.deleteMeasurement);
  const weightUnit = useSettingsStore((s) => s.weightUnit);

  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');

  const handleAdd = () => {
    const kg = convertWeightToKg(parseFloat(weight) || 0, weightUnit);
    if (kg <= 0) return;
    addMeasurement({ date: todayISO(), weightKg: kg });
    setWeight('');
    setNotes('');
  };

  return (
    <View style={[{ flex: 1 }, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Body Measurements" />
      </Appbar.Header>
      <ScreenWrapper>
        <View style={styles.form}>
          <TextInput
            label={`Weight (${weightUnit})`}
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            mode="outlined"
            style={{ flex: 1 }}
          />
          <Button mode="contained" onPress={handleAdd} style={styles.addBtn}>
            Log
          </Button>
        </View>

        <FlatList
          data={measurements}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <Card style={{ backgroundColor: theme.colors.surfaceVariant, marginVertical: spacing.xs }} elevation={0}>
              <Card.Content style={styles.row}>
                <Text variant="bodyMedium">{item.date}</Text>
                <Text variant="titleSmall">
                  {convertWeightForDisplay(item.weightKg, weightUnit)} {weightUnit}
                </Text>
                <Button
                  mode="text"
                  compact
                  onPress={() =>
                    Alert.alert('Delete?', '', [
                      { text: 'Cancel', style: 'cancel' },
                      { text: 'Delete', style: 'destructive', onPress: () => deleteMeasurement(item.id) },
                    ])
                  }
                >
                  Delete
                </Button>
              </Card.Content>
            </Card>
          )}
          scrollEnabled={false}
        />
      </ScreenWrapper>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md, alignItems: 'center' },
  addBtn: { marginTop: 6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
