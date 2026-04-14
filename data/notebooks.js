window.notebooks = {
  intro_ml: {
    title: "Intro to ML",
    phase: "Phase 01",
    meta: "3 cells · 8 min",
    cells: [
      "import sklearn",
      "from sklearn import datasets",
      "print('Welcome to ML')"
    ]
  },
  lin_reg: {
    title: "Linear Regression",
    phase: "Phase 01",
    meta: "4 cells · 12 min",
    cells: [
      "from sklearn.linear_model import LinearRegression",
      "model = LinearRegression()",
      "model.fit(X, y)",
      "print(model.coef_)"
    ]
  },
  knn: {
    title: "KNN Classification",
    phase: "Phase 01",
    meta: "4 cells · 10 min",
    cells: [
      "from sklearn.neighbors import KNeighborsClassifier",
      "clf = KNeighborsClassifier(n_neighbors=3)",
      "clf.fit(X_train, y_train)",
      "print(clf.score(X_test, y_test))"
    ]
  },
  trees: {
    title: "Decision Trees",
    phase: "Phase 02",
    meta: "5 cells · 14 min",
    cells: [
      "from sklearn.tree import DecisionTreeClassifier",
      "tree = DecisionTreeClassifier(max_depth=4)",
      "tree.fit(X_train, y_train)",
      "print(tree.score(X_test, y_test))"
    ]
  },
  svm: {
    title: "SVM Basics",
    phase: "Phase 02",
    meta: "4 cells · 11 min",
    cells: [
      "from sklearn.svm import SVC",
      "clf = SVC(kernel='rbf')",
      "clf.fit(X_train, y_train)",
      "print(clf.predict(X_test[:3]))"
    ]
  },
  cluster: {
    title: "Clustering",
    phase: "Phase 02",
    meta: "4 cells · 9 min",
    cells: [
      "from sklearn.cluster import KMeans",
      "kmeans = KMeans(n_clusters=3, random_state=0)",
      "kmeans.fit(X)",
      "print(kmeans.labels_[:10])"
    ]
  },
  adv_concepts: {
    title: "Advanced Concepts",
    phase: "Reference",
    meta: "Cheat sheet",
    cells: [
      "Precision = TP / (TP + FP)",
      "Recall = TP / (TP + FN)",
      "F1 = 2 * (precision * recall) / (precision + recall)"
    ]
  }
};
