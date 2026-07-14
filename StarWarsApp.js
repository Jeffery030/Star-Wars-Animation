import 'react-native-gesture-handler';
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Modal,
  Pressable,
  StyleSheet,
  Platform,
  Animated,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Swipeable } from 'react-native-gesture-handler';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function ListScreen({ title, url, film = false }) {
  const [items, setItems] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then(data => {
        setItems(film ? data.result : data.results);

        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }),
        ]).start();
      })
      .catch(error => console.log(error));
  }, [url]);

  const getName = item =>
    film ? item.properties.title : item.name;

  const showItem = item => {
    setSelectedItem(getName(item));
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <ScrollView>
          {items.map(item => (
            <Swipeable
              key={item.uid}
              renderRightActions={() => (
                <Pressable
                  style={styles.swipe}
                  onPress={() => showItem(item)}
                >
                  <Text style={styles.swipeText}>View</Text>
                </Pressable>
              )}
            >
              <View style={styles.item}>
                <Text style={styles.itemText}>{getName(item)}</Text>
              </View>
            </Swipeable>
          ))}
        </ScrollView>
      </Animated.View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>{selectedItem}</Text>

            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Planets() {
  return (
    <ListScreen
      title="Planets"
      url="https://www.swapi.tech/api/planets"
    />
  );
}

function Films() {
  return (
    <ListScreen
      title="Films"
      url="https://www.swapi.tech/api/films"
      film
    />
  );
}

function Spaceships() {
  return (
    <ListScreen
      title="Spaceships"
      url="https://www.swapi.tech/api/starships"
    />
  );
}

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Planets" component={Planets} />
      <Tab.Screen name="Films" component={Films} />
      <Tab.Screen name="Spaceships" component={Spaceships} />
    </Tab.Navigator>
  );
}

function Drawers() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Planets" component={Planets} />
      <Drawer.Screen name="Films" component={Films} />
      <Drawer.Screen name="Spaceships" component={Spaceships} />
    </Drawer.Navigator>
  );
}

export default function StarWarsApp() {
  return (
    <NavigationContainer>
      {Platform.OS === 'ios' ? <Tabs /> : <Drawers />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#eeeeee',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  item: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 8,
    borderRadius: 5,
  },

  itemText: {
    fontSize: 17,
  },

  swipe: {
    width: 90,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2196f3',
    marginBottom: 8,
    borderRadius: 5,
  },

  swipeText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  modalBox: {
    width: '80%',
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 10,
    alignItems: 'center',
  },

  modalText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  closeButton: {
    backgroundColor: '#2196f3',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 5,
  },

  closeText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});