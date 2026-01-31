# LingoLearn

## 功能概览
- 三大模块：单词学习、练习测试、学习进度，底部导航切换
- 单词学习：卡片翻转展示释义/例句，左右滑动切换卡片，长按弹出详情抽屉，收藏标记与语音朗读
- 练习测试：多题型（选择/填空/听力/拖拽排序），25 秒倒计时，答题即时反馈
- 学习进度：统计卡片、学习时长折线图、成就徽章与成就列表
- 体验优化：下拉刷新、虚拟列表渲染、触摸手势与拖拽排序
- 本地数据：内置 JSON 词汇/题库/成就数据，本地存储收藏与学习进度
- 用户认证：注册、登录、登出与会话保持（本地存储）

## 组件依赖图

```mermaid
graph TD
  id_App_tsx["App"]
  id_auth_AuthContext_tsx["AuthContext"]
  id_components_common_PullToRefresh_tsx["PullToRefresh"]
  id_components_common_VirtualList_tsx["VirtualList"]
  id_components_layout_AppLayout_tsx["AppLayout"]
  id_components_layout_BottomNav_tsx["BottomNav"]
  id_components_progress_AchievementBadges_tsx["AchievementBadges"]
  id_components_progress_AchievementList_tsx["AchievementList"]
  id_components_progress_ProgressChart_tsx["ProgressChart"]
  id_components_progress_StatsCards_tsx["StatsCards"]
  id_components_quiz_ChoiceQuestion_tsx["ChoiceQuestion"]
  id_components_quiz_DragSortQuestion_tsx["DragSortQuestion"]
  id_components_quiz_FillBlankQuestion_tsx["FillBlankQuestion"]
  id_components_quiz_ListeningQuestion_tsx["ListeningQuestion"]
  id_components_quiz_QuizCard_tsx["QuizCard"]
  id_components_quiz_Timer_tsx["Timer"]
  id_components_word_WordCard_tsx["WordCard"]
  id_components_word_WordDeck_tsx["WordDeck"]
  id_components_word_WordDetailDrawer_tsx["WordDetailDrawer"]
  id_pages_AuthPage_tsx["AuthPage"]
  id_pages_ProgressPage_tsx["ProgressPage"]
  id_pages_QuizPage_tsx["QuizPage"]
  id_pages_WordsPage_tsx["WordsPage"]
  id_App_tsx --> id_components_layout_AppLayout_tsx
  id_App_tsx --> id_pages_AuthPage_tsx
  id_App_tsx --> id_pages_ProgressPage_tsx
  id_App_tsx --> id_pages_QuizPage_tsx
  id_App_tsx --> id_pages_WordsPage_tsx
  id_components_layout_AppLayout_tsx --> id_components_layout_BottomNav_tsx
  id_components_progress_AchievementList_tsx --> id_components_common_VirtualList_tsx
  id_components_quiz_QuizCard_tsx --> id_components_quiz_ChoiceQuestion_tsx
  id_components_quiz_QuizCard_tsx --> id_components_quiz_DragSortQuestion_tsx
  id_components_quiz_QuizCard_tsx --> id_components_quiz_FillBlankQuestion_tsx
  id_components_quiz_QuizCard_tsx --> id_components_quiz_ListeningQuestion_tsx
  id_components_word_WordDeck_tsx --> id_components_word_WordCard_tsx
  id_pages_ProgressPage_tsx --> id_components_progress_AchievementBadges_tsx
  id_pages_ProgressPage_tsx --> id_components_progress_AchievementList_tsx
  id_pages_ProgressPage_tsx --> id_components_progress_ProgressChart_tsx
  id_pages_ProgressPage_tsx --> id_components_progress_StatsCards_tsx
  id_pages_QuizPage_tsx --> id_components_quiz_QuizCard_tsx
  id_pages_QuizPage_tsx --> id_components_quiz_Timer_tsx
  id_pages_WordsPage_tsx --> id_components_common_PullToRefresh_tsx
  id_pages_WordsPage_tsx --> id_components_common_VirtualList_tsx
  id_pages_WordsPage_tsx --> id_components_word_WordDeck_tsx
  id_pages_WordsPage_tsx --> id_components_word_WordDetailDrawer_tsx
```
