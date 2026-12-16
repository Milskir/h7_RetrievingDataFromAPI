import { View, Text, Image, StyleSheet } from 'react-native';
import type { Book } from '../types/bookTypes';

type Props = {
  item: Book;
};

export default function BookRow({ item }: Props) {
  return (
    <View style={styles.card}>
      {item.cover_i ? (
        <Image
          source={{
            uri: `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
          }}
          style={styles.cover}
        />
      ) : null}

      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.meta}>
          {item.author_name?.join(', ') ?? 'Tuntematon kirjailija'}
        </Text>

        <Text style={styles.meta}>
          Julkaisuvuosi: {item.first_publish_year ?? 'Ei tiedossa'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    gap: 12,
  },
  cover: {
    width: 80,
    height: 120,
    resizeMode: 'contain',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  meta: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
});