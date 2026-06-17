import { Image } from 'expo-image';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const POST_IMAGE = require('@/assets/images/hi.jpg');

type PostCardProps = {
  username: string;
  timeAgo: string;
  content: string;
  likes: number;
  comments: number;
  imageSource?: any;
};

function PostCard({ username, timeAgo, content, likes, comments, imageSource }: PostCardProps) {
  return (
    <ThemedView style={styles.card}>
      <View style={styles.authorRow}>
        <View style={styles.avatar}>
          <FontAwesome name="user-circle" size={36} color="#555" />
        </View>
        <View style={styles.authorInfo}>
          <ThemedText type="defaultSemiBold" style={styles.username}>
            {username}
          </ThemedText>
          <ThemedText style={styles.timeAgo}>{timeAgo}</ThemedText>
        </View>
      </View>

      <ThemedText style={styles.postContent}>{content}</ThemedText>

      {imageSource && (
        <Image
          source={imageSource}
          style={styles.postImage}
          contentFit="cover"
        />
      )}

      <View style={styles.actionsRow}>
        <View style={styles.actionItem}>
          <FontAwesome name="thumbs-up" size={16} color="#145DF7" />
          <Text style={styles.actionCount}>{likes}</Text>
        </View>
        <Text style={styles.commentsText}>{comments} comments</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <FontAwesome name="thumbs-o-up" size={18} color="#555" />
          <Text style={styles.actionButtonText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <FontAwesome name="comment-o" size={18} color="#555" />
          <Text style={styles.actionButtonText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <FontAwesome name="share" size={18} color="#555" />
          <Text style={styles.actionButtonText}>Share</Text>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

export default function NewsFeed() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#145DF7', dark: '#1d3147' }}
      headerImage={
        <View style={styles.headerIconWrapper}>
          <FontAwesome name="newspaper-o" size={200} color="white" style={{ opacity: 0.9, marginTop: 80, marginRight: 80 }} />
        </View>
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">News Feed</ThemedText>
      </ThemedView>

      <PostCard
        username="React Native Community"
        timeAgo="2 hrs ago"
        content={`Expo Router v3 is absolutely amazing! Building tab-based navigation has never been this seamless. Check out the file-based routing architecture if you haven't yet! 🚀 #Expo #ReactNative`}
        likes={142}
        comments={24}
       imageSource={POST_IMAGE}
      />

      <PostCard
        username="Code Explorer"
        timeAgo="5 hrs ago"
        content={`Just finished integrating light and dark mode using the useColorScheme() hook. Highly recommended testing your component contrast on both modes before pushing to staging! 🌗`}
        likes={56}
        comments={8}
      />

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerIconWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  card: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  authorInfo: {
    flex: 1,
  },
  username: {
    fontSize: 15,
  },
  timeAgo: {
    color: '#8d8c8c',
    fontSize: 12,
    marginTop: 1,
  },
  postContent: {
    fontSize: 14,
    lineHeight: 20,
    color: '#222',
    marginBottom: 10,
  },
  postImage: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#1a1a2e',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionCount: {
    fontSize: 13,
    color: '#555',
  },
  commentsText: {
    fontSize: 13,
    color: '#555',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 6,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  actionButtonText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
});