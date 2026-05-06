import React, {useEffect, useReducer, useState} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image
} from 'react-native';


type Movie = {
  id: number;
  name: string;
  rating: string;
  posterLabel: string;
  poster?: any;
};

type FavoriteAction = {
  type: 'toggle';
  id: number;
};

const movies: Movie[] = [
  {id: 1, name: 'Duna', rating: '8.1', posterLabel: 'Sci-Fi', poster: require('./assets/posters/duna-poster.jpg')},
  {id: 2, name: 'Interestelar', rating: '8.7', posterLabel: 'Space', poster: require('./assets/posters/interestelar-poster.jpg')},
  {id: 3, name: 'Mad Max: Estrada da Fúria', rating: '8.2', posterLabel: 'Action', poster: require('./assets/posters/mad_max-poster.jpg')},
  {id: 4, name: 'Oppenheimer', rating: '8.5', posterLabel: 'Drama', poster: require('./assets/posters/oppenheimer-poster.jpg')},
  {id: 5, name: 'Parasita', rating: '8.6', posterLabel: 'Thriller', poster: require('./assets/posters/parasita-poster.jpg')},
  {id: 6, name: 'Spider-Man: Através do Aranhaverso', rating: '8.4', posterLabel: 'Animation', poster: require('./assets/posters/spider_man-poster.jpg')},
];

const favoritesReducer = (state: number[], action: FavoriteAction) => {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id)
        ? state.filter(movieId => movieId !== action.id)
        : [...state, action.id];
    default:
      return state;
  }
};

const App = () => {
  const [filter, setFilter] = useState('');
  const [favoriteIds, dispatchFavorite] = useReducer(favoritesReducer, []);

  const filteredMovies = movies.filter(movie =>
    movie.name.toLowerCase().includes(filter.toLowerCase()),
  );

  const favoriteMovies = movies.filter(movie => favoriteIds.includes(movie.id));

  useEffect(() => {
    console.log(
      `Catálogo atualizado: filtro="${filter}", favoritos=${favoriteMovies.length}`,
    );
  }, [favoriteMovies.length, filter]);

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={filteredMovies}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.kicker}>Catálogo de Filmes</Text>
            <Text style={styles.title}>Explore, filtre e marque favoritos</Text>

            <TextInput
              value={filter}
              onChangeText={setFilter}
              placeholder="Filtrar por nome"
              placeholderTextColor="#8F98B3"
              style={styles.input}
            />

            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{filteredMovies.length}</Text>
                <Text style={styles.summaryLabel}>Filmes visíveis</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{favoriteMovies.length}</Text>
                <Text style={styles.summaryLabel}>Favoritos</Text>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Favoritos</Text>
              <Text style={styles.sectionSubtitle}>
                {favoriteMovies.length > 0
                  ? 'Seus filmes salvos'
                  : 'Nenhum favorito selecionado'}
              </Text>
            </View>

            {favoriteMovies.length > 0 ? (
              <View style={styles.favoritesStrip}>
                {favoriteMovies.map(movie => (
                  <View key={movie.id} style={styles.favoriteChip}>
                    <Text style={styles.favoriteChipText}>{movie.name}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.emptyFavorites}>
                <Text style={styles.emptyText}>
                  Toque em favoritar para montar sua lista.
                </Text>
              </View>
            )}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Filmes</Text>
              <Text style={styles.sectionSubtitle}>
                {filter ? `Resultados para "${filter}"` : 'Catálogo completo'}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nenhum filme encontrado</Text>
            <Text style={styles.emptyText}>
              Ajuste o filtro para ver outros títulos disponíveis.
            </Text>
          </View>
        }
        renderItem={({item}) => {
          const isFavorite = favoriteIds.includes(item.id);

          return (
            <View style={styles.card}>
                {item.poster ? (
                  <Image
                    source={item.poster}
                    style={styles.posterImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.poster}>
                    <Text style={styles.posterLabel}>{item.posterLabel}</Text>
                    <Text style={styles.posterHint}>Espaço reservado para poster</Text>
                  </View>
                )}

              <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                  <View style={styles.movieInfo}>
                    <Text style={styles.movieTitle}>{item.name}</Text>
                    <Text style={styles.movieRating}>Avaliação: {item.rating}</Text>
                  </View>

                  <Pressable
                    onPress={() => dispatchFavorite({type: 'toggle', id: item.id})}
                    style={({pressed}) => [
                      styles.favoriteButton,
                      isFavorite && styles.favoriteButtonActive,
                      pressed && styles.favoriteButtonPressed,
                    ]}>
                    <Text style={styles.favoriteButtonText}>
                      {isFavorite ? 'Favorito' : 'Favoritar'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 18,
  },
  kicker: {
    color: '#7DD3FC',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#243041',
    color: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#111827',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#243041',
  },
  summaryValue: {
    color: '#F8FAFC',
    fontSize: 26,
    fontWeight: '800',
  },
  summaryLabel: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 13,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 13,
  },
  favoritesStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },
  favoriteChip: {
    backgroundColor: '#1D4ED8',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  favoriteChipText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  emptyFavorites: {
    backgroundColor: '#111827',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#243041',
    padding: 16,
    marginBottom: 18,
  },
  emptyState: {
    backgroundColor: '#111827',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#243041',
    padding: 20,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyTitle: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptyText: {
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#243041',
    overflow: 'hidden',
    marginBottom: 16,
  },
  poster: {
    minHeight: 160,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  posterImage: {
    width: '100%',
    height: 160,
  },
  posterLabel: {
    color: '#7DD3FC',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  posterHint: {
    color: '#CBD5E1',
    fontSize: 13,
    textAlign: 'center',
  },
  cardBody: {
    padding: 18,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  movieInfo: {
    flex: 1,
  },
  movieTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  movieRating: {
    color: '#CBD5E1',
    fontSize: 14,
  },
  favoriteButton: {
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  favoriteButtonActive: {
    backgroundColor: '#F59E0B',
    borderColor: '#F59E0B',
  },
  favoriteButtonPressed: {
    opacity: 0.85,
  },
  favoriteButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
})