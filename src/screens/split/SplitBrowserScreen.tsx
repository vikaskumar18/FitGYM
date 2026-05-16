import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, Card, Button, useTheme, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSplitTemplates } from '../../hooks/useSplitTemplates';
import { SplitTemplate } from '../../types/split';
import { SplitStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<SplitStackParamList>;

function TemplateCard({ template, isActive, onSelect, onPreview }: {
  template: SplitTemplate;
  isActive: boolean;
  onSelect: () => void;
  onPreview: () => void;
}) {
  const theme = useTheme();
  return (
    <Card
      style={[styles.card, { backgroundColor: isActive ? theme.colors.primaryContainer : theme.colors.surfaceVariant }]}
      elevation={0}
      onPress={onPreview}
    >
      <Card.Content>
        <View style={styles.row}>
          <Text variant="titleSmall" style={{ flex: 1 }}>{template.name}</Text>
          {isActive && <Chip compact icon="check">Active</Chip>}
        </View>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}>
          {template.cycleLengthDays} day cycle · {template.targetFrequencyPerWeek}x/week
        </Text>
        <Text variant="bodySmall" numberOfLines={2} style={{ marginTop: spacing.xs }}>
          {template.description}
        </Text>
        {!isActive && (
          <Button mode="contained" onPress={onSelect} style={styles.selectBtn} compact>
            Select
          </Button>
        )}
      </Card.Content>
    </Card>
  );
}

export function SplitBrowserScreen() {
  const navigation = useNavigation<Nav>();
  const { allTemplates, activeSplit, activateSplit, isActive } = useSplitTemplates();

  return (
    <FlatList
      data={allTemplates}
      keyExtractor={(t) => t.templateId}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TemplateCard
          template={item}
          isActive={isActive(item.templateId)}
          onSelect={() => {
            activateSplit(item.templateId);
            navigation.goBack();
          }}
          onPreview={() =>
            navigation.navigate('SplitDetail', { templateId: item.templateId, readonly: true })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.base },
  card: { marginVertical: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center' },
  selectBtn: { marginTop: spacing.sm, alignSelf: 'flex-start' },
});
