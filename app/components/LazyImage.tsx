import React, { useState } from 'react';
import { Image, View, ActivityIndicator } from 'react-native';
import tw from '../config/tw';

interface Props {
  uri: string;
  style?: object;
}

const LazyImage: React.FC<Props> = ({ uri, style }) => {
  const [loading, setLoading] = useState(true);

  return (
    <View style={[tw`overflow-hidden bg-surface justify-center items-center`, style]}>
      <Image
        source={{ uri }}
        style={tw`absolute inset-0 w-full h-full`}
        resizeMode="contain"
        onLoad={() => setLoading(false)}
      />
      {loading && (
        <ActivityIndicator color="#6366f1" size="small" />
      )}
    </View>
  );
};

export default LazyImage;