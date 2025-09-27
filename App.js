import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableHighlight,} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={{ flex: 0.5, width: '100%', }}>
        <Image source={require('./assets/image1.jpg')} style={{ width: '100%', height: '100%' }} />;
      </View>
      <View style={{ flex: 0.5, backgroundColor: '#fff', width: '100%', padding: 20, }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between',}}>
          <View>
            <Text style={{ fontSize: 20, fontWeight: '700', }}>Camp Big Sky Adventure</Text>
            <Text style={{ opacity: 0.6, marginTop: 5, }}>Yellowstone National Park, Wyoming</Text>
          </View>
          <View style={{ backgroundColor: '#A8FBD3', width: 50, height: 60, borderRadius: 10, alignItems: 'center', justifyContent: 'center', }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: 'green' }}>28</Text>
            <Text style={{ opacity: 0.6 }}>June</Text>
          </View>
        </View>
        <View style={{marginTop: 10,}}>
          <Text style={{ fontSize: 15, fontWeight: '700', }}>Description</Text>
          <Text style={{marginTop: 5,}}>Explore Yellowstone and Beyond! Get your feet wet and your hands dirty, while you explore and read more...</Text>
        </View>
        <View>
          <Text style={{ fontSize: 16, fontWeight: '700', marginTop: 10,marginBottom: 15 }}>Camp Details</Text>
          <View style={{ paddingLeft: 7, flexDirection: 'row', width: '100%', flexWrap: 'wrap',rowGap: 20}}>
            <View style={{width: '50%',}}>
              <Text style={{fontSize: 14,opacity: 0.8,}}>Period</Text>
              <Text style={{fontWeight: '700',}}>3 Months</Text>
            </View>
            <View style={{width: '50%'}}>
              <Text style={{fontSize: 14,opacity: 0.8,}}>Age Group</Text>
              <Text style={{fontWeight: '700',}}>9-12 years old</Text>
            </View>
            <View style={{width: '50%'}}>
              <Text style={{fontSize: 14,opacity: 0.8,}}>Inside/Outside</Text>
              <Text style={{fontWeight: '700',}}>Outside</Text>
            </View>
            <View style={{width: '50%'}}>
              <Text style={{fontSize: 14,opacity: 0.8,}}>Lunch Provided</Text>
              <Text style={{fontWeight: '700',}}>Yes</Text>
            </View>
          </View>
          <TouchableHighlight style={{backgroundColor: 'green',alignItems: 'center',justifyContent: 'center',marginTop: 20,width: '100%',height: 50,borderRadius: 10}}>
            <Text style={{fontWeight: '700',color: '#fff'}}>Reservation</Text>
          </TouchableHighlight>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8FBD3',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
