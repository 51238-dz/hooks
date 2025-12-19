import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView, Modal, Image } from 'react-native';

const App = () => {

  const [number, setNumber] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);

  const changenumber = () => {
    if (number < 5) {
      setNumber(number + 1);
    } else {
      setNumber(1);
    }
  };

  return (
//
    <View>
 
  <Pressable onPress={() => changenumber()}>
       
        <Text
     
          style={
              // Argument -- Inside of a Style Tag
            number === 1
              ? styles.paragraph
              : number === 2
              ? styles.paragraphred
              : styles.paragraphgreen
          }>
        This is my first interest. this is {number}
        </Text>
      </Pressable>

 { number == 1 ? <ScrollView>
 <View style={styles.container}>
      <Text style={styles.paragraph}>
        Thi is coding.
      </Text>
    </View>
     
     <View style={{ alignItems: 'center' }}>
       <Pressable onPress={() => setModalVisible(true)}>
         <Image
           style={styles.image}
           source={
             imageError
               ? require('./assets/icon.png')
               : { uri: 'https://cdn.prod.website-files.com/61f7efd44d01cc87c88dc6f3/64048d2ff247d467cbf7ab2e_Step-into-the-Future-2.jpg' }
           }
           onLoadStart={() => { setImgLoading(true); setImageError(false); }}
           onLoadEnd={() => setImgLoading(false)}
           onError={() => { setImgLoading(false); setImageError(true); }}
         />
       </Pressable>
     </View>
         <View style={styles.container}>
      <Text style={styles.paragraph}>
        I want to learn coding.
      </Text>
    </View>
    </ScrollView> : number == 2 ? <ScrollView>
 <View style={styles.container}>
      <Text style={styles.paragraph}>
      Tracer 900
      </Text>
    </View>
     
     <View style={{ alignItems: 'center' }}>
       <Pressable onPress={() => setModalVisible(true)}>
         <Image
           style={styles.image}
           source={
             imageError
               ? require('./assets/icon.png')
               : { uri: 'https://ultimatemotorcycling.com/wp-content/uploads/2017/11/2019-Yamaha-Tracer-900-First-Look-sport-touring-motorcycle-4.jpg' }
           }
           onLoadStart={() => { setImgLoading(true); setImageError(false); }}
           onLoadEnd={() => setImgLoading(false)}
           onError={() => { setImgLoading(false); setImageError(true); }}
         />
       </Pressable>
     </View>
         <View style={styles.container}>
      <Text style={styles.paragraph}>
        When i get on it i can fell the adrenaline.
      </Text>
    </View>
    </ScrollView> : number == 3 ? <ScrollView>
 <View style={styles.container}>
      <Text style={styles.paragraph}>
      X6M Competition
      </Text>
    </View>
     
     <View style={{ alignItems: 'center' }}>
       <Pressable onPress={() => setModalVisible(true)}>
         <Image
           style={styles.image}
           source={
             imageError
               ? require('./assets/icon.png')
               : { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfUgHpDCnqGnD00ze5qfmyuIJeNBp4IAYo7Q&s' }
           }
           onLoadStart={() => { setImgLoading(true); setImageError(false); }}
           onLoadEnd={() => setImgLoading(false)}
           onError={() => { setImgLoading(false); setImageError(true); }}
         />
       </Pressable>
     </View>
         <View style={styles.container}>
      <Text style={styles.paragraph}>
        The BMW X6 M Competition is a high-performance Sports Activity Coupé featuring a 617 hp mild-hybrid twin-turbo V8 engine.
      </Text>
    </View>
    </ScrollView> : number == 4 ? <ScrollView>
 <View style={styles.container}>
      <Text style={styles.paragraph}>
      Boxing
      </Text>
    </View>
     
     <View style={{ alignItems: 'center' }}>
       <Pressable onPress={() => setModalVisible(true)}>
         <Image
           style={styles.image}
           source={
             imageError
               ? require('./assets/icon.png')
               : { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Fq-qC97d5OUBjllAE1q0kYSEnIoOocj4Ug&s' }
           }
           onLoadStart={() => { setImgLoading(true); setImageError(false); }}
           onLoadEnd={() => setImgLoading(false)}
           onError={() => { setImgLoading(false); setImageError(true); }}
         />
       </Pressable>
     </View>
         <View style={styles.container}>
      <Text style={styles.paragraph}>
        I want to tractice it.
      </Text>
    </View>
    </ScrollView> : number == 5 ? <ScrollView>
 <View style={styles.container}>
      <Text style={styles.paragraph}>
      Africa Twin
      </Text>
    </View>
     
     <View style={{ alignItems: 'center' }}>
       <Pressable onPress={() => setModalVisible(true)}>
         <Image
           style={styles.image}
           source={
             imageError
               ? require('./assets/icon.png')
               : { uri: 'https://cdpcdn.dx1app.com/products/USA/HO/2024/MC/DUALPURP/AFRICA_TWIN_ADVENTURE_SPORTS_ES_DCT/50/PEARL_WHITE/2000000018_480px.jpg' }
           }
           onLoadStart={() => { setImgLoading(true); setImageError(false); }}
           onLoadEnd={() => setImgLoading(false)}
           onError={() => { setImgLoading(false); setImageError(true); }}
         />
       </Pressable>
     </View>
         <View style={styles.container}>
      <Text style={styles.paragraph}>
        My Dream Bike.
      </Text>
    </View>
    </ScrollView> : null }


    </View>
  );
};

// Output (like HTML) ends here

//need to export the Component.
export default App;

//Styling -- Like CSS starts here.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'blue',
    padding: 8,
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'pink',
    padding: 8,
  },

  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paragraphred: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'green',
  },

  paragraph2: {
    margin: 14,
    fontSize: 58,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },
  image: {
    width: 200,
    height: 200,
    margin: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
  },
  closeText: {
    fontSize: 18,
    color: 'black',
  },
  modalImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
});