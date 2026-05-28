import { View, Text } from 'react-native';

export default function Dashboard() {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>OneCare Dashboard</Text>
      <View style={{ marginTop: 20 }}>
        <Text>Revenue: $2.4M</Text>
        <Text>Claims: 8,421</Text>
        <Text>AI Efficiency: +52%</Text>
      </View>
    </View>
  );
}
