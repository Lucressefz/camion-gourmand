Q1.
App
   |__ Entete ([nom: String, slogan : String])

   |__SectionMenu ([titre : String , plats : List])
                |__CartePlat ([plat: objet])git 

Q2. 

Map parcours CATEGORIES et créer 4 SectionMenu(entrée ,  plat, dessert, boisson). Les Plats sont reçus en fonction de la gatérogie. (par exemple la soupe à l'oignon sera dans la liste pour la catégorie entrée )

Q3.

Dans CartePlat, ce qui décide est la propriété de type boolean nommé "végétarien". Il s'agit d'un rendu conditionnel.

Q4.

La propriété Key sert d'identifiant unique à un élément d'une liste donnée. 
La console affiche : " react-dom_client.js?v=9d0fad68:14200 Each child in a list should have a unique "key" prop." 

Q5. 

Il ne faut modifier aucun fichier, car des composants qui servent de moules ont été crées donc si on ajoute un plat ou on en supprime un, ça n'a pas d'impat sur le fonctionnement de l'applictaion.

Q6. 

Dans App, toutes les quantités sont au même endroit et restent intactes, même quand une carte disparaît. Il suffit ensuite de passer à chaque carte sa quantité en prop.