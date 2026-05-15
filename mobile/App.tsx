import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  ActivityIndicator, 
  SafeAreaView,
  Dimensions,
  Alert
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { 
  Sparkles, 
  Video as VideoIcon, 
  Target, 
  MessageSquare, 
  Instagram, 
  Linkedin, 
  FileText,
  Zap,
  Layout,
  RefreshCw,
  Download
} from 'lucide-react-native';
import { generateSocialStrategy } from './src/services/strategyService';
import { generateVideoAd } from './src/services/veoService';
import { SocialStrategy, VideoGenerationState } from './src/types';

const { width } = Dimensions.get('window');

export default function App() {
  const [brandInput, setBrandInput] = useState('');
  const [strategy, setStrategy] = useState<SocialStrategy | null>(null);
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);
  const [apiKey, setApiKey] = useState('AIzaSyAIlZZClUd2QX9yYCjGpgj-OLFXXpL0EKA'); // Using provided free key as default
  const [videoState, setVideoState] = useState<VideoGenerationState>({
    status: 'idle',
    progress: 0,
  });

  const handleGenerateStrategy = async () => {
    if (!brandInput.trim()) return;
    setIsGeneratingStrategy(true);
    try {
      const result = await generateSocialStrategy(brandInput, apiKey);
      setStrategy(result);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to generate strategy. Please try again.");
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!strategy) return;
    setVideoState({ status: 'generating', progress: 0 });
    try {
      const videoUrl = await generateVideoAd(strategy.videoAdPrompt, apiKey, (progress) => {
        setVideoState(prev => ({ ...prev, progress, status: progress < 100 ? 'polling' : 'completed' }));
      });
      setVideoState({ status: 'completed', progress: 100, videoUrl });
    } catch (error) {
      console.error(error);
      setVideoState({ 
        status: 'error', 
        progress: 0, 
        error: error instanceof Error ? error.message : "Video generation failed." 
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.badge}>
            <Zap size={12} color="#a855f7" />
            <Text style={styles.badgeText}>AI COMMAND CENTER</Text>
          </View>
          <Text style={styles.title}>Social<Text style={{color: '#a855f7'}}>Pulse</Text></Text>
          <Text style={styles.subtitle}>Generate strategies and high-fidelity video ads.</Text>
        </View>

        {/* Brand Input */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Target size={20} color="#a855f7" />
            <Text style={styles.cardTitle}>1. Define Your Brand</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Describe your brand or product..."
            placeholderTextColor="#666"
            multiline
            value={brandInput}
            onChangeText={setBrandInput}
          />
          <TouchableOpacity 
            style={[styles.button, (!brandInput.trim() || isGeneratingStrategy) && styles.buttonDisabled]}
            onPress={handleGenerateStrategy}
            disabled={!brandInput.trim() || isGeneratingStrategy}
          >
            {isGeneratingStrategy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <View style={styles.buttonInner}>
                <Sparkles size={18} color="#fff" />
                <Text style={styles.buttonText}>Generate Strategy</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Strategy Display */}
        {strategy && (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Layout size={20} color="#a855f7" />
              <Text style={styles.cardTitle}>2. Strategy & Script</Text>
            </View>
            
            <View style={styles.statRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>CAMPAIGN</Text>
                <Text style={styles.statValue}>{strategy.campaignName}</Text>
              </View>
            </View>

            <View style={styles.scriptBox}>
              <View style={styles.scriptHeader}>
                <FileText size={14} color="#a855f7" />
                <Text style={styles.scriptLabel}>VIDEO AD SCRIPT</Text>
              </View>
              <Text style={styles.scriptText}>{strategy.videoScript}</Text>
            </View>

            <View style={styles.platformList}>
              {strategy.platformStrategies.map((plat, i) => (
                <View key={i} style={styles.platformItem}>
                  <View style={styles.platformHeader}>
                    <Text style={styles.platformName}>{plat.platform}</Text>
                  </View>
                  <Text style={styles.platformCaption}>{plat.caption}</Text>
                  <View style={styles.hashtagRow}>
                    {plat.hashtags.map((tag, j) => (
                      <Text key={j} style={styles.hashtag}>#{tag}</Text>
                    ))}
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity 
              style={[styles.button, styles.buttonWhite]}
              onPress={handleGenerateVideo}
            >
              <VideoIcon size={18} color="#000" />
              <Text style={[styles.buttonText, {color: '#000'}]}>Approve & Render Video</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Video Studio */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <VideoIcon size={20} color="#a855f7" />
            <Text style={styles.cardTitle}>3. Video Studio</Text>
          </View>
          
          <View style={styles.videoContainer}>
            {videoState.status === 'completed' && videoState.videoUrl ? (
              <Video
                source={{ uri: videoState.videoUrl }}
                rate={1.0}
                volume={1.0}
                isMuted={false}
                resizeMode={ResizeMode.COVER}
                shouldPlay
                isLooping
                style={styles.video}
                useNativeControls
              />
            ) : (
              <View style={styles.videoPlaceholder}>
                {videoState.status === 'generating' || videoState.status === 'polling' ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#a855f7" />
                    <Text style={styles.progressText}>{videoState.progress}% Rendering...</Text>
                  </View>
                ) : (
                  <VideoIcon size={40} color="#333" />
                )}
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.2)',
  },
  badgeText: {
    color: '#a855f7',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 5,
    letterSpacing: 1,
  },
  title: {
    color: '#fff',
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
    marginTop: 5,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 16,
    padding: 15,
    color: '#fff',
    fontSize: 14,
    height: 100,
    textAlignVertical: 'top',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  button: {
    backgroundColor: '#9333ea',
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonWhite: {
    backgroundColor: '#fff',
    marginTop: 20,
    flexDirection: 'row',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  statRow: {
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 15,
    borderRadius: 16,
  },
  statLabel: {
    color: '#a855f7',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 5,
  },
  statValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scriptBox: {
    backgroundColor: 'rgba(168, 85, 247, 0.05)',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.1)',
    marginBottom: 20,
  },
  scriptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  scriptLabel: {
    color: '#a855f7',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  scriptText: {
    color: '#ddd',
    fontSize: 13,
    lineHeight: 20,
  },
  platformList: {
    gap: 10,
  },
  platformItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 15,
    borderRadius: 16,
  },
  platformHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  platformName: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  platformCaption: {
    color: '#888',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 10,
  },
  hashtagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  hashtag: {
    color: '#a855f7',
    fontSize: 10,
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  videoPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  progressText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 15,
  }
});
