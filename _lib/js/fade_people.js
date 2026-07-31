/*******************************************************************************

FILE: mud_Scripts.js
REQUIRES: prototype.js, mud_FadeGallery.js
AUTHOR: Takashi Okamoto mud(tm) - http://www.mudcorp.com/
VERSION: 2.0 - converted to use prototype.js
DATE: 01/05/2006

--------------------------------------------------------------------------------

This file is part of MudFadeGallery.

	MudFadeGallery is free for anyone to use, but this header MUST be
	included, and may not be modified.

*******************************************************************************/

////////////////////////////////////////////////////////////////////////////////
// GLOBAL VARS

var imgsGallery = new Array();
var imgs;

///////////////////////////////////////////////////////////////////////////////
// MOUSE EVENTS

function setOnMouseClick() {
	var elements = document.getElementsByTagName("a");
	for (var i = 0; i < elements.length; i++) {
		switch(elements[i].className) {
			case "next":
				elements[i].onclick = function() {
					 imgs.nextImg();
					 return false;
				}
				break;
			case "prev":
				elements[i].onclick = function() {
					 imgs.prevImg();
					 return false;
				}
				break;
		}
	}
}

////////////////////////////////////////////////////////////////////////////////
// INIT

function init() {
	setOnMouseClick();
	// images gallery
	// load images note: imgsGallery[].image isn't an array of images, just strings to hold location
	imgsGallery[0] = new Object();
	imgsGallery[0].image = "_images/mo.jpg";
	imgsGallery[0].title = "mokhalil@seas.harvard.edu";
	imgsGallery[0].caption = "Ahmad (Mo) Khalil<br>Principal Investigator, <a href=_docs/CV-mokhalil.pdf target=_blank>CV</a>";
	
	imgsGallery[1] = new Object();
	imgsGallery[1].image = "_images/altangerel.jpg";
	imgsGallery[1].title = "otga@seas.harvard.edu";
	imgsGallery[1].caption = "Otgo Altangerel<br>Lab Manager";
	
	imgsGallery[2] = new Object();
	imgsGallery[2].image = "_images/angstman.jpg";
	imgsGallery[2].title = "jamesangstman@fas.harvard.edu";
	imgsGallery[2].caption = "James Angstman<br>Postdoctoral Fellow";
		
	imgsGallery[3] = new Object();
	imgsGallery[3].image = "_images/moussa.jpg";
	imgsGallery[3].title = "hagar.moussa@gmail.com";
	imgsGallery[3].caption = "Hagar Moussa<br>Postdoctoral Fellow";
	
	imgsGallery[4] = new Object();
	imgsGallery[4].image = "_images/patel.jpg";
	imgsGallery[4].title = "nikit_patel@seas.harvard.edu";
	imgsGallery[4].caption = "Nikit Patel<br>Research Scientist";
	
	imgsGallery[5] = new Object();
	imgsGallery[5].image = "_images/ravikumar.jpg";
	imgsGallery[5].title = "arjun_ravikumar@seas.harvard.edu";
	imgsGallery[5].caption = "Arjun Ravikumar<br>Research Scientist";
	
	imgsGallery[6] = new Object();
	imgsGallery[6].image = "_images/raymond.jpg";
	imgsGallery[6].title = "mraymond@broadinstitute.org";
	imgsGallery[6].caption = "Mike Raymond<br>Research Scientist";
	
	imgsGallery[7] = new Object();
	imgsGallery[7].image = "_images/tong.jpg";
	imgsGallery[7].title = "kai_tong@seas.harvard.edu";
	imgsGallery[7].caption = "Kai Tong<br>Postdoctoral Fellow";
	
	imgsGallery[8] = new Object();
	imgsGallery[8].image = "_images/wong.jpg";
	imgsGallery[8].title = "brandon_wong@seas.harvard.edu";
	imgsGallery[8].caption = "Brandon Wong<br>Research Scientist";
	
	imgsGallery[9] = new Object();
	imgsGallery[9].image = "_images/borders.jpg";
	imgsGallery[9].title = "nborders@bu.edu";
	imgsGallery[9].caption = "Nathaniel Borders<br>PhD Student";
	
	imgsGallery[10] = new Object();
	imgsGallery[10].image = "_images/chen.jpg";
	imgsGallery[10].title = "jiahao_chen@seas.harvard.edu";
	imgsGallery[10].caption = "Victor Chen<br>PhD Student";

	imgsGallery[11] = new Object();
	imgsGallery[11].image = "_images/fitzsimmons.jpg";
	imgsGallery[11].title = "abfitz@bu.edu";
	imgsGallery[11].caption = "Ben Fitzsimmons<br>PhD Student (*Co-advised)";
	
	imgsGallery[12] = new Object();
	imgsGallery[12].image = "_images/gajendiran.jpg";
	imgsGallery[12].title = "agajendi@seas.harvard.edu";
	imgsGallery[12].caption = "Anjali Gajendiran<br>PhD Student";
	
	imgsGallery[13] = new Object();
	imgsGallery[13].image = "_images/hart.jpg";
	imgsGallery[13].title = "daniel_hart@seas.harvard.edu";
	imgsGallery[13].caption = "Daniel Hart<br>Visiting Fellow";
		
	imgsGallery[14] = new Object();
	imgsGallery[14].image = "_images/kunze.jpg";
	imgsGallery[14].title = "colin_kunze@seas.harvard.edu";
	imgsGallery[14].caption = "Colin Kunze<br>Visiting Fellow";
	
	imgsGallery[15] = new Object();
	imgsGallery[15].image = "_images/loshinsky.jpg";
	imgsGallery[15].title = "sarah_loshinsky@seas.harvard.edu";
	imgsGallery[15].caption = "Sarah Loshinsky<br>PhD Student";
	
	imgsGallery[16] = new Object();
	imgsGallery[16].image = "_images/ornstein.jpg";
	imgsGallery[16].title = "thea_ornstein@seas.harvard.edu";
	imgsGallery[16].caption = "Thea Ornstein<br>PhD Student";
	
	imgsGallery[17] = new Object();
	imgsGallery[17].image = "_images/silfen.jpg";
	imgsGallery[17].title = "zachary_silfen@seas.harvard.edu";
	imgsGallery[17].caption = "Zach Silfen<br>PhD Student";

	imgsGallery[18] = new Object();
	imgsGallery[18].image = "_images/tchantouridze.jpg";
	imgsGallery[18].title = "etchanto@bu.edu";
	imgsGallery[18].caption = "Liz Tchantouridze<br>PhD Student";

	imgsGallery[19] = new Object();
	imgsGallery[19].image = "_images/urban.jpg";
	imgsGallery[19].title = "joseph_urban@seas.harvard.edu";
	imgsGallery[19].caption = "Joseph Urban<br>PhD Student";

	imgsGallery[20] = new Object();
	imgsGallery[20].image = "_images/ye.jpg";
	imgsGallery[20].title = "hanrong_ye@seas.harvard.edu";
	imgsGallery[20].caption = "Hanrong (Belle) Ye<br>Visiting Fellow";
	
	imgsGallery[21] = new Object();
	imgsGallery[21].image = "_images/yimer-wolle.jpg";
	imgsGallery[21].title = "ezirayw@bu.edu";
	imgsGallery[21].caption = "Ezira Yimer Wolle<br>PhD Student";
			
	var start = 0;
	imgs = new MudFadeGallery('imgs', 'imgDisplay', imgsGallery, {startNum: start, preload: true, autoplay: 0});
	
	// set the initial captions
	var title = (imgsGallery[0].title) ? imgsGallery[0].title : "No Title";
	var caption = (imgsGallery[0].caption) ? imgsGallery[0].caption : "No caption";
	$("imgDisplay_title").innerHTML = title;
	$("imgDisplay_caption").innerHTML = caption;
	$("imgDisplay").src = imgsGallery[start].image;
}

////////////////////////////////////////////////////////////////////////////////
// EVENTS

Event.observe(window, 'load', init, false);