import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Filter } from '../../types';
import { BEAUTY_FILTERS, STICKER_FILTERS, EFFECT_FILTERS } from '../../constants/filters';

interface FilterSelectorProps {
  selectedFilter: Filter | null;
  onSelectFilter: (filter: Filter | null) => void;
}

export default function FilterSelector({
  selectedFilter,
  onSelectFilter,
}: FilterSelectorProps) {
  const renderFilterItem = (filter: Filter) => {
    const isSelected = selectedFilter?.id === filter.id;
    
    return (
      <TouchableOpacity
        key={filter.id}
        style={[styles.filterItem, isSelected && styles.filterItemSelected]}
        onPress={() => onSelectFilter(isSelected ? null : filter)}
      >
        <View style={[styles.filterIcon, isSelected && styles.filterIconSelected]}>
          <Text style={styles.filterEmoji}>
            {filter.type === 'beauty' ? '✨' : filter.type === 'sticker' ? '🎭' : '🎨'}
          </Text>
        </View>
        <Text style={[styles.filterName, isSelected && styles.filterNameSelected]}>
          {filter.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 뷰티 필터 */}
        <View style={styles.filterGroup}>
          <Text style={styles.groupTitle}>뷰티</Text>
          <View style={styles.filterRow}>
            {BEAUTY_FILTERS.map(renderFilterItem)}
          </View>
        </View>

        {/* 스티커 필터 */}
        <View style={styles.filterGroup}>
          <Text style={styles.groupTitle}>스티커</Text>
          <View style={styles.filterRow}>
            {STICKER_FILTERS.map(renderFilterItem)}
          </View>
        </View>

        {/* 이펙트 필터 */}
        <View style={styles.filterGroup}>
          <Text style={styles.groupTitle}>이펙트</Text>
          <View style={styles.filterRow}>
            {EFFECT_FILTERS.map(renderFilterItem)}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingVertical: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  filterGroup: {
    marginRight: 24,
  },
  groupTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 12,
  },
  filterItem: {
    alignItems: 'center',
    marginRight: 12,
  },
  filterItemSelected: {
    opacity: 1,
  },
  filterIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  filterIconSelected: {
    borderColor: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  filterEmoji: {
    fontSize: 28,
  },
  filterName: {
    color: '#fff',
    fontSize: 11,
    textAlign: 'center',
  },
  filterNameSelected: {
    fontWeight: '600',
  },
});

