import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { List, Text, Switch, useTheme, Divider, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { useSettingsStore } from '../../store/useSettingsStore';
import { AI_PROVIDERS } from '../../data/aiProviders';
import { checkAllKeys } from '../../services/aiKeyStore';
import { AIProviderID } from '../../types/aiProvider';
import { SettingsStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<SettingsStackParamList>;

export function AIProviderSelectorScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const { aiProviderSettings, setActiveAIProvider, setKeyStatus, aiProviderKeyStatus } = useSettingsStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAllKeys(['anthropic', 'gemini', 'grok', 'openai']).then((statuses) => {
      Object.entries(statuses).forEach(([id, has]) => setKeyStatus(id, has));
      setLoading(false);
    });
  }, []);

  return (
    <ScreenWrapper padded={false}>
      <List.Section>
        <List.Subheader>Active Provider</List.Subheader>
        {(Object.values(AI_PROVIDERS) as typeof AI_PROVIDERS[AIProviderID][]).map((p) => {
          const hasKey = aiProviderKeyStatus[p.id] ?? false;
          const isActive = aiProviderSettings.activeProviderId === p.id;
          return (
            <List.Item
              key={p.id}
              title={p.displayName}
              description={hasKey ? 'Key saved' : 'No API key'}
              left={(props) => (
                <List.Icon
                  {...props}
                  icon={isActive ? 'radiobox-marked' : 'radiobox-blank'}
                  color={isActive ? theme.colors.primary : undefined}
                />
              )}
              right={() => (
                <Button
                  mode="text"
                  compact
                  onPress={() => navigation.navigate('AIKeyEntry', { providerId: p.id })}
                >
                  {hasKey ? 'Edit Key' : 'Add Key'}
                </Button>
              )}
              onPress={() => hasKey && setActiveAIProvider(p.id)}
            />
          );
        })}
      </List.Section>
    </ScreenWrapper>
  );
}
