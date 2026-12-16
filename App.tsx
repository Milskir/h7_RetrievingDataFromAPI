import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, ActivityIndicator, Button, TextInput } from 'react-native';
import type { Book, BookResponse } from './types/bookTypes';
import BookRow from './components/BookRow';
import Search from './components/Search';

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [searched, setSearched] = useState<boolean>(false);
  const [numFound, setNumFound] = useState<number>(0);
  const [sortOrder, setSortOrder] = useState<string>('default');
  const [minYear, setMinYear] = useState<string>('');

  async function fetchBooks() {
    if (!query.trim() || loading) {
      return;
    }

    setLoading(true);
    setError('');
    setBooks([]);
    setSearched(true);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query.trim())}&limit=20&fields=key,title,author_name,first_publish_year,cover_i`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }

      const data: BookResponse = await response.json();

      setBooks(data.docs);
      setNumFound(data.numFound);
    } catch (error) {
      setError('Kirjojen hakeminen epäonnistui.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredBooks = minYear.trim()
    ? books.filter(book =>
        book.first_publish_year !== undefined &&
        book.first_publish_year >= Number(minYear))
    : books;

  const sortedBooks = [...filteredBooks];

  if (sortOrder === 'oldest') {
    sortedBooks.sort(
      (a, b) =>
        (a.first_publish_year ?? Infinity) -
        (b.first_publish_year ?? Infinity)
    );
  } else if (sortOrder === 'newest') {
    sortedBooks.sort(
      (a, b) =>
        (b.first_publish_year ?? 0) -
        (a.first_publish_year ?? 0)
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.title}>KirjaJahti</Text>

      <Search
        value={query}
        onChangeText={setQuery}
        onSearch={fetchBooks}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : books.length > 0 ? (
        <>
          <Text style={styles.message}>
            Löydetty {numFound} tulosta.
            Näytetään {sortedBooks.length}.
          </Text>

          <TextInput
            style={styles.filterInput}
            placeholder="Julkaistu aikaisintaan vuonna..."
            value={minYear}
            onChangeText={setMinYear}
            keyboardType="number-pad"
            maxLength={4}
          />

          <View style={styles.sortButtons}>
            <Button
              title="Oletus"
              onPress={() => setSortOrder('default')}
            />

            <Button
              title="Vanhimmat"
              onPress={() => setSortOrder('oldest')}
            />

            <Button
              title="Uusimmat"
              onPress={() => setSortOrder('newest')}
            />
          </View>

          <FlatList
            data={sortedBooks}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => <BookRow item={item} />}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <Text style={styles.message}>
                Suodatusta vastaavia kirjoja ei löytynyt.
              </Text>
            }
          />
        </>
      ) : (
        <Text style={styles.message}>
          {searched
            ? 'Kirjoja ei löytynyt.'
            : 'Etsi kirjoja nimellä tai kirjailijalla.'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  message: {
    fontSize: 14,
    color: '#555',
    marginBottom: 12,
  },
  filterInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 45,
    marginBottom: 12,
  },
  sortButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
});