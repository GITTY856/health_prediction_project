#*****************************Libraries*********************************#
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder,StandardScaler,LabelEncoder
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
from sklearn.model_selection import cross_val_score
import matplotlib.pyplot as plt
from sklearn.tree import plot_tree


from sklearn.experimental import enable_iterative_imputer
from sklearn.impute import IterativeImputer
from sklearn.preprocessing import MinMaxScaler
#***********************************************************************#

df=pd.read_csv("indian_liver_patient.csv")
# #************Graph showing Missing Values Before Cleaning***************#
# plt.figure(figsize=(10,5))
# df.isna().sum().plot(kind='bar', color='salmon', edgecolor='black')      
# plt.title("Missing Values Before Cleaning")
# plt.ylabel("Count")
# plt.tight_layout()
# plt.show()
#***********************************************************************#

#*****************************Data Cleaning*****************************#
nums_cols=df.select_dtypes(include=["int64","float64"]).columns.tolist() #Contain Numerical Columns
cat_cols=df.select_dtypes(include=["object"]).columns.tolist()           #Contain Catogerical Columns   
for c in nums_cols:                                                      #Loop for Replace Missing Value With Nan
    df[c]=pd.to_numeric(df[c],errors="coerce")
for c in cat_cols:                                                       #Loop For Replace Missing Value With "NaN" String than to Nan missing value by pd.NA 
    df[c]=df[c].astype(str).str.strip().str.title().replace("Nan",pd.NA)
df["Dataset"]=df["Dataset"].map({1:1,2:0})                               #Map the Value Dataset/Result Column to 1:1(True)&2:0(False)
target="Dataset"                                                         #Target Containing Result Column
df.dropna(subset=[target],inplace=True)                                  #Drop Column in which ther is no data in Target Column
df=df.drop_duplicates()                                                  #Drop Duplicate Columns
df.fillna(df.median(numeric_only=True),inplace=True)                     #Fill Nan Value in numerical values with median of columns   
df.fillna(df.mode().iloc[0],inplace=True)                                #Fill <NA> Value in Catogerical Column with Mode OF columns
X=df.drop(columns=[target])                                              #Contain Columns other than target Column   
Y=df[target].astype(int).values                                          #Contain Target Column and Converted it value to Integer Data Type
#***********************************************************************#

#************Graph showing Missing Values After Cleaning***************#
# plt.figure(figsize=(10,5))
# df.isna().sum().plot(kind='bar', color='skyblue', edgecolor='black')     
# plt.title("Missing Values After Cleaning")
# plt.ylabel("Count")
# plt.tight_layout()
# plt.show()
# #***********************************************************************#

# #********Plot numerical feature distribution after cleaning*************#
# df.select_dtypes(include=["float64","int64"]).hist(bins=20, figsize=(12,8), color='steelblue', edgecolor='black')#Graph showing Feature Distributions After Cleaning
# plt.suptitle("Feature Distributions After Cleaning")
# plt.tight_layout()
# plt.show()
# #***********************************************************************#

# #*********************Plot correlation heatmap**************************#
# plt.figure(figsize=(10,8))
# plt.imshow(df.select_dtypes(include=["float64","int64"]).corr(), cmap='coolwarm', interpolation='nearest')#Graph showing Correlation Heatmap Between Numeric Features
# plt.colorbar()
# plt.title("Correlation Heatmap Between Numeric Features")
# plt.tight_layout()
# plt.show()
# #***********************************************************************#

#**************************Data Preprocessing***************************#
nums_cols=X.select_dtypes(include=["int64","float64"]).columns.tolist()  #Redefining numerical column with X numpy arrays columns
cat_cols=X.select_dtypes(include=["object"]).columns.tolist()            #Redefining Catogerical column with X numpy arrays columns
enc=OneHotEncoder(handle_unknown="ignore",sparse_output=False)           #Object Of OneHotEncoder(Ignore the unidentified Value,Dont form sparse matrix)
Cat=enc.fit_transform(X[cat_cols])                                       #Encoded Catogerical Column In Binary 0/1 as Male(0,1)&Female(1,0)
scale=StandardScaler()                                                   #Object Of StandardScaler(for Scaling the vlaue Close to each other)
Num=scale.fit_transform(X[nums_cols])                                    #Scale all the values of numerical columns to Z-value((value-Mean)/Standard Deviation) making Column Mean=0&SD=1 for all
stk=np.hstack([Cat,Num])                                                 #Joining together Encoded Catorgerical Column and scaled Numerical Columns in a Horizontal Stack    
#***********************************************************************#

#************************Train&Test Splitting***************************#
Xtrain,Xtest,Ytrain,Ytest=train_test_split(stk,Y,test_size=0.30,stratify=Y,random_state=42) #Splitting Data into Train data for identifying pattern and the evaluate on test data with Algorithms
#***********************************************************************#

# #**********Graph showing class distribution in Train vs Test************#
# labels, counts_train = np.unique(Ytrain, return_counts=True)
# _, counts_test = np.unique(Ytest, return_counts=True)
# x = np.arange(len(labels))
# width = 0.35
# plt.figure(figsize=(6,5))
# plt.bar(x - width/2, counts_train, width, label='Train', color='orange')
# plt.bar(x + width/2, counts_test, width, label='Test', color='green')
# plt.xticks(x, labels)
# plt.ylabel("Count")
# plt.title("Class Distribution in Train vs Test Split")                  #Graph showing Train-Test Class Balance
# plt.legend()
# plt.tight_layout()
# plt.show()
#***********************************************************************#

#***********************Decision tree Algorithm*************************#
Dtree=DecisionTreeClassifier(criterion="gini",                            #Create an Untrain tree object of Decision Tree Classfier
max_depth=None,
min_samples_split=20,
min_samples_leaf=3,
max_features='sqrt',
random_state=42)                                                          
Dtree.fit(Xtrain,Ytrain)                                                  #Create a tree by training on data on 70% data Column and labelled Column
prediction=Dtree.predict(Xtest)                                           #Create a numpy array  of prediction based on 30% Xtest Data
acc=accuracy_score(Ytest,prediction)*100                                  #Calculate Accuracy By comparing prediction array result and #)% of Ytest labelled Data                
#***********************************************************************#

#**********************Accuracy Details********************************#
print("Decision Tree\n")
scores = cross_val_score(Dtree, stk, Y, cv=5)
print("\nCross-validation accuracies:", scores * 100)
print("Mean Cross-validation accuracy:", scores.mean() * 100)
print("Best Accuracy=",acc) 
train_acc = Dtree.score(Xtrain, Ytrain) * 100
test_acc = Dtree.score(Xtest, Ytest) * 100
print(f"Train Accuracy: {train_acc:.2f}%")
print(f"Test Accuracy: {test_acc:.2f}%")
#***********************************************************************#

# #***********************Plot Train vs Test accuracy*********************#
# plt.figure(figsize=(5,4))
# plt.bar(["Train","Test"], [train_acc, test_acc], color=['steelblue','salmon'])   #Graph showing Train vs Test Accuracy Comparison
# plt.ylabel("Accuracy (%)")
# plt.title("Train vs Test Accuracy")
# plt.tight_layout()
# plt.show()
# #***********************************************************************#

# #***********************Plot Decision Tree Visualization****************#
# plt.figure(figsize=(20,10))
# plot_tree(Dtree, filled=True, rounded=True)                                   #Graph showing Decision Tree Structure Visualization
# plt.title("Decision Tree Visualization")
# plt.tight_layout()
# plt.show()
# #***********************************************************************#

# #***********************Plot Feature Importance************************#
# importances = Dtree.feature_importances_
# plt.figure(figsize=(10,6))
# plt.bar(range(len(importances)), importances, color='teal', edgecolor='black')  #Graph showing Feature Importance from Decision Tree
# plt.title("Feature Importance from Decision Tree")
# plt.xlabel("Feature Index")
# plt.ylabel("Importance")
# plt.tight_layout()
# plt.show()
# #***********************************************************************#

# #*****************Plot Cross-validation Accuracy per Fold*************#
# cv_scores = scores * 100
# plt.figure(figsize=(8,5))
# plt.bar(range(1,len(cv_scores)+1), cv_scores, color='purple', edgecolor='black') #Graph showing Cross-validation Accuracy per Fold
# plt.axhline(np.mean(cv_scores), color='red', linestyle='--', label=f"Mean={np.mean(cv_scores):.2f}%")
# plt.title("Cross-validation Accuracy per Fold")
# plt.xlabel("Fold")
# plt.ylabel("Accuracy (%)")
# plt.legend()
# plt.tight_layout()
# plt.show()
# #***********************************************************************#
