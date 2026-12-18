import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  SkipForward,
  SkipBack,
  X,
  AlertCircle,
  CheckCircle2,
  Clock,
  User,
  PlayCircle,
  ChevronDown,
  ChevronRight,
  Loader2,
  FileText,
  LockKeyhole,
  ClipboardCheck,
  BookOpen,
    RefreshCw
} from 'lucide-react';
import { getFinalAssessment, getMyCourseBySlug, updateVideoProgress } from '../api/api';

const CoursePlayer = ({ slug: propSlug }) => {
  const { slug: paramSlug } = useParams();
  const slug = propSlug || paramSlug;
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState(null);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showError, setShowError] = useState(false);
  const [courseData, setCourseData] = useState(null);
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [isUpdatingProgress, setIsUpdatingProgress] = useState(false);
  const [showFinalAssessmentModal, setShowFinalAssessmentModal] = useState(false);
  const [finalAssessmentData, setFinalAssessmentData] = useState(null);

  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const progressUpdateTimeout = useRef(null);

  // Security: Prevent right-click, screen recording, and keyboard shortcuts
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && (e.key === 's' || e.key === 'S' || e.key === 'u' || e.key === 'U')) ||
        (e.ctrlKey && e.shiftKey && (e.key === 'i' || e.key === 'I')) ||
        e.key === 'F12' ||
        (e.ctrlKey && e.key === 'p') ||
        (e.ctrlKey && e.key === 'P') ||
        (e.key === 'PrintScreen')
      ) {
        e.preventDefault();
        return false;
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        return false;
      }
    };

    const handleCopy = (e) => {
      if (e.target.closest('video') || e.target.closest('.video-container')) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('copy', handleCopy);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('copy', handleCopy);
    };
  }, []);

  // Fetch course data by slug
  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        if (!slug) {
          setError("No course slug provided");
          setIsLoading(false);
          return;
        }

        const response = await getMyCourseBySlug(slug);

        if (response && response.success === true && response.course) {
          const course = response.course;
          setCourseData(course);

          const initialExpanded = {};
          if (course.modules && course.modules.length > 0) {
            initialExpanded[course.modules[0].id] = true;
          }
          setExpandedModules(initialExpanded);

          if (course.modules && course.modules.length > 0) {
            const firstModule = course.modules[0];
            if (firstModule.videos && firstModule.videos.length > 0) {
              setSelectedVideo(firstModule.videos[0]);
              setCurrentModuleIndex(0);
              setCurrentVideoIndex(0);
            }
          }

          setError(null);
        } else {
          setError(response?.message || "Failed to fetch course data");
        }
      } catch (err) {
        console.error("Error fetching course:", err);
        setError(err.message || "Failed to fetch course data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourseData();
  }, [slug]);

  // Handle video selection
  const handleVideoSelect = (moduleIndex, videoIndex, video) => {
    if (selectedVideo && progress > 0) {
      saveProgress(selectedVideo.id, progress, currentTime);
    }

    setSelectedVideo(video);
    setCurrentModuleIndex(moduleIndex);
    setCurrentVideoIndex(videoIndex);
    setProgress(0);
    setCurrentTime(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  // Handle Final Assessment
  const handleFinalAssessment = async () => {
    try {
      const response = await getFinalAssessment(slug);
      if (response.success && response.data && response.data.length > 0) {
        const assessment = response.data[0];
        setFinalAssessmentData(assessment);
        setShowFinalAssessmentModal(true);
      } else {
        setError(response.message || "No final assessment available");
        setShowError(true);
      }
    } catch (error) {
      console.error("Error fetching final assessment:", error);
      setError(error.message || "Failed to load final assessment");
      setShowError(true);
    }
  };

  // Handle Start Final Assessment
  const handleStartFinalAssessment = () => {
    if (!finalAssessmentData) return;

    navigate('/dashboard', {
      state: {
        activeComponent: 'assessment',
        assessmentId: finalAssessmentData.id,
        assessmentTitle: finalAssessmentData.title || 'Final Assessment',
        moduleId: null,
        moduleTitle: 'Final Assessment',
        courseId: courseData.id,
        courseTitle: courseData.title,
        passingScore: finalAssessmentData.passing_score,
        totalQuestions: finalAssessmentData.total_questions,
        timeLimit: finalAssessmentData.time_limit_minutes,
        assessmentUrl: finalAssessmentData.start_url,
        courseSlug: courseData.slug,
        isFinalAssessment: true
      }
    });
  };

  // Toggle module expansion
  const toggleModule = (moduleId) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  // Save progress to API
  const saveProgress = async (videoId, progressPercentage, watchTime) => {
    if (isUpdatingProgress) return;

    try {
      setIsUpdatingProgress(true);

      const progressData = {
        progress_percentage: Math.round(progressPercentage),
        watch_time_seconds: Math.round(watchTime),
        is_completed: progressPercentage >= 95
      };

      const response = await updateVideoProgress(videoId, progressData);

      if (response && response.success) {
        setSelectedVideo(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            progress: {
              ...prev.progress,
              progress_percentage: Math.round(progressPercentage),
              watch_time_seconds: Math.round(watchTime),
              is_completed: progressPercentage >= 95,
              last_watched_at: new Date().toISOString()
            }
          };
        });
      }
    } catch (error) {
      console.error("Failed to save progress:", error);
    } finally {
      setIsUpdatingProgress(false);
    }
  };

  const handleStartAssessment = (assessment) => {
    navigate('/dashboard', {
      state: {
        activeComponent: 'assessment',
        assessmentId: assessment.id,
        assessmentTitle: assessment.title,
        moduleId: assessment.module_id,
        moduleTitle: assessment.module_title,
        courseId: courseData.id,
        courseTitle: courseData.title,
        passingScore: assessment.passing_score,
        totalQuestions: assessment.total_questions,
        timeLimit: assessment.time_limit_minutes,
        assessmentUrl: assessment.start_url,
        courseSlug: courseData.slug
      }
    });
  };

  useEffect(() => {
    if (videoRef.current && selectedVideo?.file_url) {
      const video = videoRef.current;
      video.load();

      if (selectedVideo.progress?.resume_position) {
        video.currentTime = selectedVideo.progress.resume_position;
        setCurrentTime(selectedVideo.progress.resume_position);
        setProgress((selectedVideo.progress.resume_position / video.duration) * 100);
      }

      const handleLoadedMetadata = () => {
        setDuration(video.duration);
        if (selectedVideo.progress?.resume_position) {
          video.currentTime = selectedVideo.progress.resume_position;
        }
      };

      const handleError = () => {
        setError('Failed to load video. Please try again.');
        setShowError(true);
      };

      const handleEnded = () => {
        setIsPlaying(false);
        if (progress > 90) {
          saveProgress(selectedVideo.id, 100, video.duration);
        }
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('error', handleError);
      video.addEventListener('ended', handleEnded);

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('error', handleError);
        video.removeEventListener('ended', handleEnded);
      };
    }
  }, [selectedVideo]);

  useEffect(() => {
    if (isPlaying && selectedVideo && progress > 0) {
      if (progressUpdateTimeout.current) {
        clearTimeout(progressUpdateTimeout.current);
      }
      progressUpdateTimeout.current = setTimeout(() => {
        const currentWatchTime = videoRef.current?.currentTime || 0;
        saveProgress(selectedVideo.id, progress, currentWatchTime);
      }, 5000);
    }

    return () => {
      if (progressUpdateTimeout.current) {
        clearTimeout(progressUpdateTimeout.current);
      }
    };
  }, [isPlaying, progress, selectedVideo]);

  useEffect(() => {
    return () => {
      if (selectedVideo && progress > 0) {
        const currentWatchTime = videoRef.current?.currentTime || 0;
        saveProgress(selectedVideo.id, progress, currentWatchTime);
      }
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => { });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleProgress = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const percentage = x / width;
    if (videoRef.current) {
      videoRef.current.currentTime = percentage * videoRef.current.duration;
      setProgress(percentage * 100);
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e) => {
    const value = parseFloat(e.target.value);
    setVolume(value);
    if (videoRef.current) {
      videoRef.current.volume = value;
      videoRef.current.muted = value === 0;
      setIsMuted(value === 0);
    }
  };

  const toggleFullscreen = () => {
    if (playerRef.current) {
      if (!document.fullscreenElement) {
        playerRef.current.requestFullscreen().catch(() => { });
        setIsFullscreen(true);
      } else {
        document.exitFullscreen().catch(() => { });
        setIsFullscreen(false);
      }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimeout);
    const timeout = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
    setControlsTimeout(timeout);
  };

  const handleMouseLeave = () => {
    if (isPlaying) {
      setShowControls(false);
    }
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const changePlaybackSpeed = (speed) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleSkipForward = () => {
    if (videoRef.current) {
      const newTime = Math.min(videoRef.current.currentTime + 10, videoRef.current.duration);
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleSkipBackward = () => {
    if (videoRef.current) {
      const newTime = Math.max(videoRef.current.currentTime - 10, 0);
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const getVideoStatus = (video) => {
    if (video.progress) {
      if (video.progress.is_completed) return 'completed';
      if (video.progress.progress_percentage > 0) return 'in-progress';
    }
    return 'not-started';
  };

  const getProgressColor = () => {
    if (progress < 30) return 'bg-red-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const renderTextWithNewlines = (text) => {
    if (!text) return null;
    const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length === 0) return null;
    return (
      <div className="space-y-1">
        {lines.map((line, index) => (
          <p key={index} className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">•</span>
            <span className="flex-1">{line.trim()}</span>
          </p>
        ))}
      </div>
    );
  };

  const renderTitleWithNewlines = (title) => {
    if (!title) return null;
    const lines = title.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length === 0) return title;
    return (
      <div>
        {lines.map((line, index) => (
          <div key={index} className={index > 0 ? 'mt-1' : ''}>
            {line.trim()}
          </div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'm':
          toggleMute();
          break;
        case 'ArrowRight':
          handleSkipForward();
          break;
        case 'ArrowLeft':
          handleSkipBackward();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F6F7F9] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading course...</p>
        </div>
      </div>
    );
  }

  if (error || !courseData) {
    return (
      <div className="min-h-screen bg-[#F6F7F9] flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-sm max-w-md">
          <h3 className="text-xl font-semibold text-gray-700">Failed to load course</h3>
          <p className="text-gray-500 mt-2">{error || "Course not found"}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const progressStats = courseData.progress_stats || {};
  const totalModules = courseData.modules?.length || 0;
  const totalVideos = progressStats.total_videos || 0;
  const completedVideos = progressStats.completed_videos || 0;
  const courseProgressPercentage = progressStats.progress_percentage || 0;

  const currentModule = courseData.modules?.[currentModuleIndex] || {};
  const currentAssessment = currentModule.assessments?.[0] || null;

  // Final Assessment Modal Component
  // ✅ Final Assessment Modal with Retry button on Fail

const FinalAssessmentModal = () => {
  if (!showFinalAssessmentModal || !finalAssessmentData) return null;

  const userProgress = finalAssessmentData.user_progress || {};
  const isCompleted = userProgress.is_completed || userProgress.is_passed || userProgress.status === 'completed';
  const isPassed = userProgress.is_passed || false;
  const isInProgress = userProgress.status === 'in_progress';
  
  // Status text and color
  let statusText = 'Not Started';
  let statusColor = 'text-gray-600';
  let badgeColor = 'bg-gray-100 text-gray-600';
  
  if (isPassed) {
    statusText = ' Passed';
    statusColor = 'text-green-600';
    badgeColor = 'bg-green-50 text-green-600';
  } else if (isCompleted && !isPassed) {
    statusText = 'Failed';
    statusColor = 'text-red-600';
    badgeColor = 'bg-red-50 text-red-600';
  } else if (isInProgress) {
    statusText = 'In Progress';
    statusColor = 'text-yellow-600';
    badgeColor = 'bg-yellow-50 text-yellow-600';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 p-6 relative animate-fadeIn">
        {/* Close button */}
        <button
          onClick={() => setShowFinalAssessmentModal(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
            isPassed ? 'bg-green-100' : isCompleted && !isPassed ? 'bg-red-100' : 'bg-purple-100'
          }`}>
            {isPassed ? (
              <CheckCircle2 size={24} className="text-green-600" />
            ) : isCompleted && !isPassed ? (
              <AlertCircle size={24} className="text-red-600" />
            ) : (
              <FileText size={24} className="text-purple-600" />
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">Final Assessment</h3>
            <p className="text-sm text-gray-500 mt-0.5">{courseData?.title || 'Course'}</p>
          </div>
        </div>

        {/* Assessment Details */}
        <div className="space-y-4">
          {/* <div className="bg-gray-50 rounded-xl p-4">
            <p className="font-medium text-gray-800">{finalAssessmentData.title || 'Assessment'}</p>
            {finalAssessmentData.description && (
              <p className="text-sm text-gray-600 mt-1">{finalAssessmentData.description}</p>
            )}
          </div> */}

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Total Questions</p>
              <p className="text-xl font-bold text-blue-600">{finalAssessmentData.total_questions || 0}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Passing Score</p>
              <p className="text-xl font-bold text-green-600">{finalAssessmentData.passing_score || 0}%</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Time Limit</p>
              <p className="text-xl font-bold text-yellow-600">{finalAssessmentData.time_limit_minutes || 0} min</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${badgeColor}`}>
              <p className="text-xs text-gray-500">Status</p>
              <p className={`text-xl font-bold ${statusColor}`}>{statusText}</p>
            </div>
          </div>

          {isCompleted && userProgress.score !== undefined && userProgress.score !== null && (
            <div className={`rounded-xl p-4 text-center ${isPassed ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="text-sm text-gray-500">Your Score</p>
              <p className={`text-2xl font-bold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
                {userProgress.score} / {finalAssessmentData.total_questions || 0}
              </p>
              <p className={`text-sm font-medium ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
                {isPassed ? ' Passed!' : ' Failed'}
              </p>
        
            </div>
          )}

          {/* Show failed attempts count if available */}
          {!isPassed && isCompleted && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-center">
              <p className="text-sm text-orange-700">
                You didn't pass this assessment. You can try again!
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons - Based on status */}
        <div className="mt-6 flex gap-3">
          {/* ✅ If NOT STARTED or IN PROGRESS - Show Start/Continue Button */}
          {!isCompleted && (
            <button
              onClick={handleStartFinalAssessment}
              className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition flex items-center justify-center gap-2"
            >
              {isInProgress ? (
                <>
                  <Clock size={18} />
                  Continue Assessment
                </>
              ) : (
                <>
                  <Play size={18} />
                  Start Assessment
                </>
              )}
            </button>
          )}

          {/* ✅ If FAILED - Show Retry/Start Again Button */}
          {isCompleted && !isPassed && (
            <button
              onClick={handleStartFinalAssessment}
              className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition flex items-center justify-center gap-2"
            >
              <RefreshCw size={18} />
              Retry Assessment
            </button>
          )}

          {/* ✅ If PASSED - Show Close Button */}
          {isPassed && (
            <button
              onClick={() => setShowFinalAssessmentModal(false)}
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={18} />
              Completed ✅
            </button>
          )}

          {/* Cancel Button - Always visible (except maybe passed) */}
          {!isPassed && (
            <button
              onClick={() => setShowFinalAssessmentModal(false)}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
  return (
    <div
      className="min-h-screen bg-[#F6F7F9]"
      onContextMenu={(e) => {
        e.preventDefault();
        return false;
      }}
    >
      {isUpdatingProgress && (
        <div className="fixed bottom-4 right-4 z-50 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 text-sm">
          <Loader2 size={16} className="animate-spin" />
          <span>Saving progress...</span>
        </div>
      )}

      {showError && (
        <div className="fixed top-4 right-4 z-50 bg-red-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 max-w-md">
          <AlertCircle size={20} />
          <span>{error}</span>
          <button onClick={() => setShowError(false)} className="ml-4 hover:opacity-70">
            <X size={18} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-20">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-gray-900 truncate">{courseData.title}</h1>
            <p className="text-sm text-gray-500">{courseData.instructor?.name || "Instructor"}</p>
          </div>

          <button
            onClick={handleFinalAssessment}
            className="ml-4 px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition whitespace-nowrap flex items-center gap-2 text-white"
            style={{ backgroundColor: '#16a34a' }}
          >
            <FileText size={16} />
            Final Assessment
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-0">

        {/* LEFT - Course Curriculum */}
        <div className="col-span-3 bg-white border-r border-gray-200 min-h-screen overflow-y-auto">
          <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
            <h2 className="font-bold text-lg">Course Content</h2>
            <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
              <span>{totalModules} Modules</span>
              <span>•</span>
              <span>{totalVideos} Videos</span>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-semibold text-green-600">{courseProgressPercentage}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full mt-1">
                <div className="h-2 rounded-full bg-green-500 transition-all" style={{ width: `${courseProgressPercentage}%` }} />
              </div>
            </div>
          </div>

          <div className="pb-4">
            {courseData.modules && courseData.modules.map((module, moduleIndex) => {
              const isExpanded = expandedModules[module.id];
              const moduleVideos = module.videos || [];
              const moduleProgress = module.stats?.progress_percentage || 0;
              const hasAssessment = module.assessments && module.assessments.length > 0;

              return (
                <div key={module.id} className="border-b border-gray-100">
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="w-full text-left p-4 hover:bg-gray-50 transition flex items-start gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-500">Module {moduleIndex + 1}</span>
                        {module.stats?.is_completed && (
                          <CheckCircle2 size={14} className="text-green-500 flex-shrink-0" />
                        )}
                        {hasAssessment && (
                          <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            Assessment
                          </span>
                        )}
                      </div>
                      <div className="font-medium text-sm mt-0.5">
                        {renderTitleWithNewlines(module.title)}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        <span>{moduleVideos.length} videos</span>
                        {module.stats && (
                          <>
                            <span>•</span>
                            <span>{moduleProgress}% complete</span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-400 text-sm flex-shrink-0 mt-1">
                      {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="bg-gray-50">
                      {moduleVideos.map((video, videoIndex) => {
                        const status = getVideoStatus(video);
                        const isSelected = selectedVideo?.id === video.id;

                        return (
                          <button
                            key={video.id}
                            onClick={() => handleVideoSelect(moduleIndex, videoIndex, video)}
                            className={`w-full text-left px-6 py-3 flex items-start gap-3 hover:bg-gray-100 transition ${isSelected ? 'bg-green-50 border-l-4 border-green-500' : ''
                              }`}
                          >
                            {status === 'completed' && (
                              <CheckCircle2 size={16} className="text-green-500 flex-shrink-0 mt-1" />
                            )}
                            {status === 'in-progress' && (
                              <Clock size={16} className="text-yellow-500 flex-shrink-0 mt-1" />
                            )}
                            {status === 'not-started' && (
                              <PlayCircle size={16} className="text-gray-400 flex-shrink-0 mt-1" />
                            )}
                            <div className="flex-1 min-w-0">
                              <div className={`text-sm ${isSelected ? 'font-medium text-green-700' : 'text-gray-700'}`}>
                                {renderTitleWithNewlines(video.title)}
                              </div>
                              {video.description && (
                                <div
                                  className="text-xs text-gray-400 mt-1 line-clamp-2"
                                  dangerouslySetInnerHTML={{
                                    __html: video.description
                                  }}
                                />
                              )}
                            </div>
                            {video.progress?.progress_percentage > 0 && video.progress?.progress_percentage < 100 && (
                              <span className="text-xs text-gray-400 flex-shrink-0">{video.progress.progress_percentage}%</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER - Video Player */}
        <div className="col-span-6 p-6 space-y-4 bg-[#F6F7F9]">
          {/* Video Player */}
          <div className="bg-black rounded-2xl overflow-hidden shadow-lg">
            <div
              ref={playerRef}
              className="relative aspect-video flex items-center justify-center video-container"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onContextMenu={(e) => {
                e.preventDefault();
                return false;
              }}
            >
              {selectedVideo?.file_url ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-contain"
                  onTimeUpdate={handleProgress}
                  onClick={togglePlay}
                  src={selectedVideo.file_url}
                  poster={selectedVideo.thumbnail_url || courseData.image_url}
                  playsInline
                  controlsList="nodownload noremoteplayback noplaybackrate"
                  disablePictureInPicture
                  onContextMenu={(e) => {
                    e.preventDefault();
                    return false;
                  }}
                  onCopy={(e) => {
                    e.preventDefault();
                    return false;
                  }}
                />
              ) : (
                <div className="text-white text-center p-8">
                  <PlayCircle size={64} className="mx-auto mb-4 opacity-50" />
                  <p className="text-gray-400">Select a video to start learning</p>
                </div>
              )}

              {/* Watermark overlay */}
              {selectedVideo && (
                <div className="absolute top-4 right-4 pointer-events-none opacity-20">
                  <div className="bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                    {courseData.title?.substring(0, 20) || 'Protected Content'}
                  </div>
                </div>
              )}

              {/* Central Play Button */}
              {selectedVideo && !isPlaying && !isLoading && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <div className="w-20 h-20 rounded-full bg-green-600/90 hover:bg-green-600 flex items-center justify-center transition transform group-hover:scale-105 shadow-xl">
                    <Play size={40} className="ml-1 text-white" />
                  </div>
                </button>
              )}

              {/* Video Controls */}
              {selectedVideo && (
                <div
                  className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div
                      className="relative h-1 bg-gray-600 rounded-full cursor-pointer group"
                      onClick={handleSeek}
                    >
                      <div
                        className={`h-full ${getProgressColor()} rounded-full transition-all`}
                        style={{ width: `${progress}%` }}
                      />
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition shadow-lg"
                        style={{ left: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-1">
                      <button onClick={togglePlay} className="p-2 hover:bg-white/10 rounded-lg transition">
                        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                      </button>
                      <button onClick={handleSkipBackward} className="p-2 hover:bg-white/10 rounded-lg transition">
                        <SkipBack size={16} />
                      </button>
                      <button onClick={handleSkipForward} className="p-2 hover:bg-white/10 rounded-lg transition">
                        <SkipForward size={16} />
                      </button>
                      <div className="flex items-center gap-2 ml-2">
                        <button onClick={toggleMute} className="p-2 hover:bg-white/10 rounded-lg transition">
                          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={volume}
                          onChange={handleVolumeChange}
                          className="w-20 h-1 bg-gray-600 rounded-full appearance-none cursor-pointer"
                        />
                      </div>
                      <span className="text-sm ml-2">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <div className="relative">
                        <button
                          onClick={() => {
                            const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
                            const currentIndex = speeds.indexOf(playbackSpeed);
                            const nextIndex = (currentIndex + 1) % speeds.length;
                            changePlaybackSpeed(speeds[nextIndex]);
                          }}
                          className="p-2 hover:bg-white/10 rounded-lg transition text-xs font-medium"
                        >
                          {playbackSpeed}x
                        </button>
                      </div>
                      <button onClick={toggleFullscreen} className="p-2 hover:bg-white/10 rounded-lg transition">
                        {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Video Info */}
          {selectedVideo && (
            <div className="bg-white rounded-xl shadow-sm p-5">
              <div className="font-semibold text-lg">
                {renderTitleWithNewlines(selectedVideo.title)}
              </div>

              <p className="text-gray-500 text-sm mt-1">
                Module: {selectedVideo.module_title || `Module ${currentModuleIndex + 1}`}
              </p>

              {selectedVideo.description && (
                <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    📖 Description
                  </h4>

                  <div
                    className="text-sm text-gray-600 leading-5
                       [&_ul]:list-disc
                       [&_ul]:pl-5
                       [&_ul]:mb-3
                       [&_li]:mb-1
                       [&_p]:mb-3
                       [&_strong]:font-semibold
                       [&_strong]:text-gray-700"
                    dangerouslySetInnerHTML={{
                      __html: selectedVideo.description
                    }}
                  />
                </div>
              )}

              {selectedVideo.progress && (
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                  <span className={`px-3 py-1 rounded-full ${selectedVideo.progress.is_completed
                    ? 'bg-green-100 text-green-700'
                    : selectedVideo.progress.progress_percentage > 0
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-600'
                    }`}>
                    {selectedVideo.progress.is_completed
                      ? '✓ Completed'
                      : selectedVideo.progress.progress_percentage > 0
                        ? `${selectedVideo.progress.progress_percentage}% watched`
                        : 'Not started'}
                  </span>
                  {selectedVideo.progress.last_watched_at && (
                    <span className="text-gray-400">Last watched: {new Date(selectedVideo.progress.last_watched_at).toLocaleDateString()}</span>
                  )}
                  {selectedVideo.progress.watch_time_seconds > 0 && (
                    <span className="text-gray-400">
                      Watch time: {Math.floor(selectedVideo.progress.watch_time_seconds / 60)}m {Math.floor(selectedVideo.progress.watch_time_seconds % 60)}s
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Module Assessment Prompt */}
          {currentAssessment && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                  <FileText size={20} className="text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{currentAssessment.title}</p>
                  <div className="text-sm text-gray-500 flex items-center gap-1.5">
                    {currentAssessment.user_progress?.is_passed ? (
                      <>
                        <CheckCircle2 size={15} className="text-green-600" />
                        <span>You passed this assessment!</span>
                      </>
                    ) : currentAssessment.user_progress?.status === 'in_progress' ? (
                      <>
                        <Clock size={15} className="text-yellow-600" />
                        <span>Continue your assessment</span>
                      </>
                    ) : (
                      <>
                        <FileText size={15} className="text-blue-600" />
                        <span>Ready to take the assessment</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              {!currentAssessment.user_progress?.is_passed && (
                <button
                  onClick={() => handleStartAssessment(currentAssessment)}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium transition bg-green-600 text-white hover:bg-green-700 whitespace-nowrap"
                >
                  {currentAssessment.user_progress?.status === 'in_progress'
                    ? 'Continue Assessment'
                    : 'Start Assessment →'}
                </button>
              )}
            </div>
          )}

          {/* Module Description */}
          {courseData.modules && courseData.modules[currentModuleIndex]?.description && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={17} className="text-blue-700" />
                <h4 className="font-medium text-blue-800 text-sm">
                  Module Overview
                </h4>
              </div>
              <div className="text-sm text-blue-700">
                {renderTextWithNewlines(courseData.modules[currentModuleIndex].description)}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT - Course Info & Progress */}
        <div className="col-span-3 bg-white border-l border-gray-200 p-6 space-y-6">
          {/* Course Stats */}
          <div>
            <h3 className="font-bold text-lg">Course Progress</h3>
            <div className="mt-4">
              <div className="text-4xl font-bold text-green-600">{courseProgressPercentage}%</div>
              <div className="h-2 rounded-full bg-gray-200 mt-3">
                <div className="h-2 rounded-full bg-green-500 transition-all" style={{ width: `${courseProgressPercentage}%` }} />
              </div>
              <div className="flex justify-between mt-2 text-sm text-gray-500">
                <span>{courseProgressPercentage}% Complete</span>
                <span>{100 - courseProgressPercentage}% Remaining</span>
              </div>
            </div>
            <div className="grid grid-cols-3 mt-6 text-center border-t pt-4">
              <div>
                <p className="text-2xl font-bold text-gray-800">{completedVideos}</p>
                <p className="text-xs text-gray-500">Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{totalVideos - completedVideos}</p>
                <p className="text-xs text-gray-500">Remaining</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{totalModules}</p>
                <p className="text-xs text-gray-500">Modules</p>
              </div>
            </div>
          </div>

          {/* Instructor Info */}
          {courseData.instructor && (
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3">Instructor</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {courseData.instructor.profile_image ? (
                    <img src={courseData.instructor.profile_image} alt={courseData.instructor.name} className="w-full h-full object-cover" />
                  ) : (
                    <User size={24} className="text-gray-500" />
                  )}
                </div>
                <div>
                  <h4 className="font-medium">{courseData.instructor.name}</h4>
                  <p className="text-sm text-gray-500">{courseData.instructor.credentials}</p>
                </div>
              </div>
            </div>
          )}

          {/* Protected Content Notice */}
          <div className="border-l-4 border-red-500 pl-3 py-2 bg-red-50 rounded-r-lg">
            <div className="flex items-center gap-2">
              <LockKeyhole size={16} className="text-red-600" />
              <p className="text-sm font-medium text-red-600">
                Protected Content
              </p>
            </div>
            <p className="text-xs text-red-500 mt-0.5">Recording or redistribution prohibited</p>
          </div>

          {/* Requirements */}
          {courseData.requirements && courseData.requirements.length > 0 && (
            <div className="border-t pt-4">
              <div className="flex items-center gap-2 mb-2">
                <ClipboardCheck size={18} className="text-green-600" />
                <h3 className="font-semibold">Requirements</h3>
              </div>
              <ul className="space-y-1 text-sm text-gray-600">
                {courseData.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* What You'll Learn */}
          {courseData.what_you_learn && courseData.what_you_learn.length > 0 && (
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-2">What You'll Learn</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                {courseData.what_you_learn.slice(0, 5).map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
                {courseData.what_you_learn.length > 5 && (
                  <li className="text-green-600 text-xs font-medium">+{courseData.what_you_learn.length - 5} more</li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Final Assessment Modal */}
      <FinalAssessmentModal />
    </div>
  );
};

export default CoursePlayer;