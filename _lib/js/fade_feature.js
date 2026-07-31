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
	imgsGallery[0].image = "_images/image-10.jpg"; 
	imgsGallery[0].title = "Journal cover illustration for our <a href=_papers/newby-cell2017.pdf target=_blank>paper</a> reporting a synthetic biology tool for measuring and modulating prion and protein aggregation states in live cells";

	imgsGallery[1] = new Object();
	imgsGallery[1].image = "_images/image-12.jpg"; 
	imgsGallery[1].title = "Journal cover illustration for our <a href=_papers/wong-nbt2018.pdf target=_blank>paper</a> reporting the development of <a href=https://www.fynchbio.com target=_blank>eVOLVER</a>, an open-source platform for automated continuous culture and evolution";

//	imgsGallery[1] = new Object();
//	imgsGallery[1].image = "_images/image-12.jpg"; 
//	imgsGallery[1].title = "Our <a href=https://www.fynchbio.com target=_blank>eVOLVER</a> system, a DIY platform for automated cell growth and laboratory evolution. See also our <a href=https://www.nature.com/articles/nbt.4151 target=_blank>paper</a> in <i>Nature Biotechnology</i>";

	imgsGallery[2] = new Object();
	imgsGallery[2].image = "_images/image-09.jpg"; 
	imgsGallery[2].title = "Lab outing at Mo's house (July 2014)";
	
	imgsGallery[3] = new Object();
	imgsGallery[3].image = "_images/image-11.jpg"; 
	imgsGallery[3].title = "Journal cover illustration for our <a href=_papers/keung-cell2014.pdf target=_blank>paper</a> applying synthetic biology to investigate and engineer chromatin regulation";
	
	imgsGallery[4] = new Object();
	imgsGallery[4].image = "_images/image-02.jpg"; 
	imgsGallery[4].title = "Journal cover illustration for our <a href=_papers/khalil-nrg2010.pdf target=_blank>review paper</a> on synthetic biology in <i>Nature Reviews Genetics</i>";

//	imgsGallery[3] = new Object();
//	imgsGallery[3].image = "_images/image-07.jpg"; 
//	imgsGallery[3].title = "See our feature entitled <a href=_papers/khalil-scientist2013.pdf target=_blank>'Engineering Life'</a> in <i>The Scientist</i>";
	
//	imgsGallery[5] = new Object();
//	imgsGallery[5].image = "_images/image-08.jpg"; 
//	imgsGallery[5].title = "The Biological Design Center Team: (from left) Doug Densmore, Chris Chen, Mo Khalil, and Wilson Wong (<a href=http://www.bu.edu/research/articles/biological-design-center-coming-to-life/ target=_blank>see article</a>).";

//	imgsGallery[4] = new Object();
//	imgsGallery[4].image = "_images/image-01.jpg";
//	imgsGallery[4].title = "Rainbow cells: Programmable microfluidic devices (image courtesy, J.P. Urbanski)";

//	imgsGallery[2].image = "_images/image-06.jpg"; 
//	imgsGallery[2].title = "BU's Synthetic Biology Team: (from left) Mo Khalil, Jim Collins, Doug Densmore, and Wilson Wong (<a href=http://www.bu.edu/bostonia/campaign12/synbio/ target=_blank>see article & video</a>).";
//	imgsGallery[4] = new Object();
//	imgsGallery[4].image = "_images/image-05.jpg";
//	imgsGallery[4].title = "Microfluidic large-scale integration (LSI) devices (image courtesy, J.P. Urbanski)";
	
	var start = 0;
	imgs = new MudFadeGallery('imgs', 'imgDisplay', imgsGallery, {startNum: start, preload: true, autoplay: 0});
	
	// set the initial captions
	var title = (imgsGallery[0].title) ? imgsGallery[0].title : "No Title";
	var caption = (imgsGallery[0].caption) ? imgsGallery[0].caption : "No caption";
	$("imgDisplay_title").innerHTML = title;
	$("imgDisplay").src = imgsGallery[start].image;
}

////////////////////////////////////////////////////////////////////////////////
// EVENTS

Event.observe(window, 'load', init, false);