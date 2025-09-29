import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableHighlight, } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={require('./assets/image1.jpg')} style={styles.img} />
      </View>
      <View style={styles.textContainer}>
        <View style={styles.firstRow}>
          <View>
            <Text style={styles.firstRowText1}>Camp Big Sky Adventure</Text>
            <Text style={styles.firstRowText2}>Yellowstone National Park, Wyoming</Text>
          </View>
          <View style={styles.dateContainer}>
            <Text style={styles.dateText1}>28</Text>
            <Text style={styles.dateText2}>June</Text>
          </View>
        </View>
        <View style={styles.secondRow}>
          <Text style={styles.secondRowText1}>Description</Text>
          <Text style={styles.secondRowText2}>Explore Yellowstone and Beyond! Get your feet wet and your hands dirty, while you explore and read more...</Text>
        </View>
        <View>
          <Text style={styles.details}>Camp Details</Text>
          <View style={styles.detailsContainer}>
            <View style={styles.detailsItemContainer}>
              <Text style={styles.detailsItemText1}>Period</Text>
              <Text style={styles.detailsItemText2}>3 Months</Text>
            </View>
            <View style={styles.detailsItemContainer}>
              <Text style={styles.detailsItemText1}>Age Group</Text>
              <Text style={styles.detailsItemText2}>9-12 years old</Text>
            </View>
            <View style={styles.detailsItemContainer}>
              <Text style={styles.detailsItemText1}>Inside/Outside</Text>
              <Text style={styles.detailsItemText2}>Outside</Text>
            </View>
            <View style={styles.detailsItemContainer}>
              <Text style={styles.detailsItemText1}>Lunch Provided</Text>
              <Text style={styles.detailsItemText2}>Yes</Text>
            </View>
          </View>
          <TouchableHighlight style={styles.btn}>
            <Text style={styles.btnText}>Reservation</Text>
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

  imageContainer: {
    flex: 0.5,
    width: '100%',
  },

  img: {
    width: '100%',
    height: '100%',
  },

  textContainer: {
    flex: 0.5,
    backgroundColor: '#fff',
    width: '100%',
    padding: 20,
  },

  firstRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  firstRowText1: {
    fontSize: 20,
    fontWeight: '700',
  },

  firstRowText2: {
    opacity: 0.6,
    marginTop: 5, 
  },

  dateContainer: {
    backgroundColor: '#A8FBD3',
    width: 50,
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateText1: {
    fontSize: 18,
    fontWeight: '700',
    color: 'green',
  },

  dateText2: {
    opacity: 0.6,
  },

  secondRow: {
    marginTop: 10, 
  },

  secondRowText1: {
    fontSize: 15,
    fontWeight: '700', 
  },

  secondRowText2: {
    marginTop: 5,
  },

  details: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 15,
  },

  detailsContainer: {
    paddingLeft: 7,
    flexDirection: 'row',
    width: '100%',
    flexWrap: 'wrap',
    rowGap: 20,
  },

  detailsItemContainer: {
     width: '50%', 
  },

  detailsItemText1: {
    fontSize: 14,
    opacity: 0.8, 
  },

  detailsItemText2: {
    fontWeight: '700',
  },

  btn: {
    backgroundColor: 'green',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    width: '100%',
    paddingVertical: 10,
    borderRadius: 10,
  },

  btnText: {
    fontWeight: '700',
    color: '#fff',
  },
});
