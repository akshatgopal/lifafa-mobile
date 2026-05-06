import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { PillButton } from '../../src/components/ui/PillButton';
import { WeddingCard } from '../../src/components/weddings/WeddingCard';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { useWeddings, type Wedding } from '../../src/hooks/useWeddings';
import { TOKENS, FONTS } from '../../src/constants/tokens';

const TAB_BAR_RESERVED = 96;

export default function WeddingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data, loading, error, refetch } = useWeddings();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleCardPress = (w: Wedding) => {
    Alert.alert('Coming soon', `Detail view for "${w.event_name ?? 'this wedding'}" not yet built.`);
  };

  const goAdd = () => router.push('/(tabs)/new-wedding' as never);

  const renderEmpty = () => {
    if (loading) {
      return (
        <View style={styles.center}>
          <ActivityIndicator color={TOKENS.white} />
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.center}>
          <EmptyState
            icon="⚠️"
            heading="Couldn't load weddings"
            sub={error.message}
          />
          <View style={{ marginTop: 16, width: '80%' }}>
            <PillButton label="Retry" onPress={refetch} variant="ghost" />
          </View>
        </View>
      );
    }
    return (
      <View style={styles.center}>
        <EmptyState
          heading="No weddings yet"
          sub="Tap below to add your first wedding."
        />
      </View>
    );
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.05} />
      <View style={styles.glow} />

      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.title}>Weddings</Text>
        <TouchableOpacity style={styles.profileChip} activeOpacity={0.7}>
          <Text style={styles.profileGlyph}>👤</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data ?? []}
        keyExtractor={w => w.id}
        renderItem={({ item }) => (
          <WeddingCard
            name={item.event_name ?? 'Untitled wedding'}
            date={item.event_date}
            onPress={() => handleCardPress(item)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingBottom: insets.bottom + TAB_BAR_RESERVED + 80,
            flexGrow: 1,
          },
        ]}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={loading && !!data}
            onRefresh={refetch}
            tintColor={TOKENS.white}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <View
        style={[
          styles.ctaWrap,
          { bottom: insets.bottom + TAB_BAR_RESERVED },
        ]}
      >
        <PillButton label="+ Add New Wedding" onPress={goAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    top: '10%',
    right: '-20%',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(212,168,232,0.25)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    color: TOKENS.white,
    letterSpacing: -0.56,
  },
  profileChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileGlyph: { fontSize: 16 },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  ctaWrap: {
    position: 'absolute',
    left: 20,
    right: 20,
  },
});
