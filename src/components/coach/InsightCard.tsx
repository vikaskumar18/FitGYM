import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { InsightCard as InsightCardType } from '../../types/coach';
import { Badge } from '../common/Badge';
import { spacing } from '../../constants/spacing';

interface Props {
  insight: InsightCardType;
}

const SEVERITY_VARIANT = {
  info: 'primary',
  warning: 'warning',
  positive: 'success',
} as const;

export function InsightCard({ insight }: Props) {
  const theme = useTheme();
  return (
    <Card style={{ backgroundColor: theme.colors.surface }}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {insight.weekLabel}
          </Text>
          <Text variant="bodySmall">
            {insight.sessionsCompleted}/{insight.sessionsPlanned} sessions
          </Text>
        </View>
        <Text variant="bodyMedium" style={{ marginVertical: spacing.sm }}>
          {insight.summary}
        </Text>
        {insight.insights.map((item, i) => (
          <View key={i} style={styles.item}>
            <Badge label={item.type.replace(/_/g, ' ')} variant={SEVERITY_VARIANT[item.severity]} />
            <Text variant="bodySmall" style={{ flex: 1, marginLeft: spacing.xs }}>
              {item.message}
            </Text>
          </View>
        ))}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
  item: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.xs },
});
