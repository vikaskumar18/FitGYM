import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button, Appbar, useTheme } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useSettingsStore } from '../../store/useSettingsStore';
import { saveAPIKey, getAPIKey, deleteAPIKey } from '../../services/aiKeyStore';
import { AI_PROVIDERS } from '../../data/aiProviders';
import { SettingsStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';

type Route = RouteProp<SettingsStackParamList, 'AIKeyEntry'>;

export function AIKeyEntryScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute<Route>();
  const { providerId } = route.params;
  const { setKeyStatus } = useSettingsStore();
  const [key, setKey] = useState('');
  const [loading, setLoading] = useState(false);
  const provider = AI_PROVIDERS[providerId];

  useEffect(() => {
    getAPIKey(providerId).then((stored) => {
      if (stored) setKey(stored);
    });
  }, [providerId]);

  const handleSave = async () => {
    if (!key.trim() || key.trim().length < 10) {
      Alert.alert('Invalid key', 'Please enter a valid API key.');
      return;
    }
    setLoading(true);
    await saveAPIKey(providerId, key.trim());
    setKeyStatus(providerId, true);
    setLoading(false);
    navigation.goBack();
  };

  const handleDelete = async () => {
    Alert.alert('Remove Key', `Remove ${provider.displayName} API key?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await deleteAPIKey(providerId);
          setKeyStatus(providerId, false);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={[{ flex: 1 }, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={provider.displayName} subtitle="API Key" />
      </Appbar.Header>
      <View style={styles.content}>
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}>
          Your API key is stored securely on-device and never sent to our servers.
          Get a key from {provider.docsUrl}
        </Text>
        <TextInput
          label="API Key"
          value={key}
          onChangeText={setKey}
          mode="outlined"
          secureTextEntry
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Button
          mode="contained"
          onPress={handleSave}
          loading={loading}
          disabled={loading}
          style={styles.btn}
        >
          Save Key
        </Button>
        <Button
          mode="text"
          onPress={handleDelete}
          textColor={theme.colors.error}
          style={styles.btn}
        >
          Remove Key
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.base },
  input: { marginBottom: spacing.md },
  btn: { marginBottom: spacing.sm },
});
