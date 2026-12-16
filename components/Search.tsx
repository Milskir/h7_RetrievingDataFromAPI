import { View, TextInput, Button, StyleSheet } from 'react-native';

type Props = {
  value: string;
  onChangeText: (term: string) => void;
  onSearch: () => void;
};

export default function Search({
  value,
  onChangeText,
  onSearch
}: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Hae kirjaa tai kirjailijaa"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSearch}
      />

      <Button
        title="Hae"
        onPress={onSearch}
        disabled={!value.trim()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 45,
  },
});