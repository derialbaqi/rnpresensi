import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import React, { Component } from 'react'
import MapView, {Callout, Marker, Polygon} from 'react-native-maps'
import * as geolib from 'geolib'
import Geolocation from '@react-native-community/geolocation'

//list polygon area presensi kampus STTI
const areaPresensi = [
  {latitude: 0.9210373151913888, longitude: 104.45395050618669},
  {latitude: 0.9210389098363181, longitude: 104.45381653870712},
  {latitude: 0.9208499444068389, longitude: 104.45380856445237},
  {latitude: 0.9208451604717838, longitude: 104.45410121960121},
  {latitude: 0.9209464204290569, longitude: 104.4541020170267},
  {latitude: 0.9209591775888094, longitude: 104.45394253193196},
]

class AppPresensi extends Component {

  state = {
    myLatitude: 0,
    myLongitude: 0,
  }

  componentDidMount() {
    Geolocation.watchPosition(
      (position) => {
        console.log(position)
        const data = position.coords
        this.setState({myLatitude: data.latitude, myLongitude: data.longitude})
        console.log(this.state.myLatitude)
        console.log(this.state.myLongitude)
      },
      (error) => Alert.alert('GetCurrentPosition Error', JSON.stringify(error)),
      {enableHighAccuracy: false, timeout: 20000, maximumAge: 1000},
    )
  }

  _getCurrentLocation() {
    Geolocation.getCurrentPosition(
      (pos) => {
        const data = pos.coords
        this.setState({myLatitude: data.latitude, myLongitude: data.longitude})
        console.log(this.state.myLatitude)
        console.log(this.state.myLongitude)
      },
      (error) => Alert.alert('GetCurrentPosition Error', JSON.stringify(error)),
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000
      }
    )
  }
  _validateCurentLocation() {
    var checkLocation = geolib.isPointInPolygon(
      { 
        latitude: this.state.myLatitude, 
        longitude: this.state.myLongitude 
      },
      areaPresensi
    );
    console.log(checkLocation);
    if (checkLocation == true){
      Alert.alert('Presensi Berhasil.');
    }else{
      Alert.alert('Presensi Gagal. Posisi presensi anda belum valid. Anda masih di luar area presensi.');
    }
  }

  render() { 
    return ( 
      <View style={{flex: 1}}>
        <MapView
          style={{flex: 1}}
          zoomControlEnabled={true}
          initialRegion={{
            latitude: 0.9214624204281456,
            longitude: 104.45423805759988,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          mapType={'satellite'}
          showsMyLocationButton={true}          
          zoomEnabled={true}
          followsUserLocation={true}
          >
            <Marker
                title='Posisi Saya'
                coordinate={{latitude: this.state.myLatitude, longitude: this.state.myLongitude}}
            />
            <Polygon
                coordinates={areaPresensi}
                strokeColor="#f4f41d"
                fillColor="rgba(255,0,0,0.1)"
                strokeWidth={1}
            />
        </MapView>
        <Callout style={styles.buttonCallout}>
            <TouchableOpacity style={[styles.touchable]} onPress={() => this._getCurrentLocation()}>
                <Text style={styles.touchableText}>Get Posisi Ku</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.touchable]} onPress={() => this._validateCurentLocation()}>
                <Text style={styles.touchableText}>Check Presensi</Text>
            </TouchableOpacity>
        </Callout>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  buttonCallout: {
      flex: 1,
      flexDirection:'column',
      position:'absolute',
      bottom:10,
      alignSelf: "center",
      justifyContent: "space-between",
      backgroundColor: "transparent",
      borderWidth: 0.5,
      borderRadius: 20,
  },
  touchable: {
      backgroundColor: "lightblue",
      padding: 10,
      margin: 10
  },
  touchableText: {
      fontSize: 24,
      textAlign: 'center',
      color: "black",
  },
});

export default AppPresensi;