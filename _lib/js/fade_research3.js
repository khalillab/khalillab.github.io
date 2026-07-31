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
	imgsGallery[0].image = "_images/research3.png";
	imgsGallery[0].title = "BUILD-TO-TEACH";
//	imgsGallery[0].title = "Lab Technologies to Interrogate Adaptation and Evolution";
	imgsGallery[0].caption = "";
	
	imgsGallery[1] = new Object();
	imgsGallery[1].image = "_images/white.png";
	imgsGallery[1].title = "BUILD-TO-TEACH";
	imgsGallery[1].caption = "Synthetic reconstitution offers yet another exciting possibility – to not just control native functions of cells and organisms, but also to “teach” them to perform entirely new functions. In particular, we are interested in using synthetic circuitry coupled with continuous evolution technologies to program cells to perform their own evolutionary search for new solutions to challenging biological problems. </P> Continuous evolution has emerged as a powerful approach to define evolutionary trajectories and their dynamics. It also enables a new paradigm for protein engineering, with the potential to generate proteins with radically altered or new functions by enabling extensive speed, scale, and depth in an evolutionary search. However, these methods have faced technical limitations, greatly limiting the transformative potential of this approach. To overcome these hurdles, our lab has developed novel technologies, including eVOLVER — the world’s most customizable, scalable, and accessible continuous culture and evolution platform (<a href=_papers/wong-nbt2018.pdf target=_blank>Wong, Mancuso et al, <I> Nat Biotechnol </I> 2018</a>). Using these continuous evolution tools, we are establishing automated and scalable platforms to generate previously-intractable molecules of therapeutic and biomedical importance, including novel genome editing agents, enzymes, antibodies, signaling molecules, and beyond (<a href=_papers/huang-heins-nbt2023.pdf target=_blank>Huang, Heins et al, <I> Nat Biotechnol </I> 2023</a>; <a href=_papers/zhong-acssynbio2020.pdf target=_blank>Zhong, Wong et al, <I> ACS Synth Biol </I> 2020</a>). We are also harnessing eVOLVER to enable fundamental studies on the ecology and evolution of multi-species communities, such as the human microbiome. </P> Importantly, we make the technologies we develop widely usable and accessible to the scientific community. For example, eVOLVER is a low-cost, open-source system, designed to promote wide adoption, rapid customization, and reproducible and scalable processes. eVOLVER has been distributed to many laboratories worldwide, and countless others have built their own eVOLVER systems based on protocols and materials our lab has made freely available. See eVOLVER <a href=https://www.fynchbio.com/ target=_blank> Info Page</a>, <a href=https://khalil-lab.gitbook.io/evolver target=_blank> Wiki</a>, <a href=https://www.evolver.bio/ target=_blank> Discourse Page</a> and <a href=https://github.com/FYNCH-BIO/ target=_blank> Code Repository</a>.";
//	imgsGallery[1].caption = "The experimental study of adaptation and evolution requires growing cells in controlled environments and continuous evaluation of fitness of a biological system (e.g. an organism, cellular circuit, or enzyme). Remarkably, tools to perform this function have not advanced in recent years despite rapid developments in molecular/genomic technologies. To address this gap, our group developed <a href=https://www.fynchbio.com target=_blank>eVOLVER</a>, an automated continuous culture platform for highly flexible and scalable cell growth and evolution (<a href=_papers/wong-nbt2018.pdf target=_blank>Wong, Mancuso et al, <I> Nature Biotechnology</I> 2018</a>). Based on do-it-yourself open-source components, eVOLVER uniquely allows precise, independent, and multiparameter control of culture conditions across a large array of miniature bioreactors. This has brought large-scale growth/selection experiments to small labs, providing them a platform to construct fitness landscapes and conduct experimental evolution campaigns across precisely-tuned environments. Current efforts include adapting eVOLVER to study the evolution of antimicrobial resistance in the laboratory, microbiome science/modeling, and to enable scalable, hands-free directed evolution of biomolecules towards challenging functions. We proudly support an open-source/science enterprise to promote widespread adoption of eVOLVER, as well as to promote rigor and reproducibility in science. See eVOLVER <a href=https://www.evolver.bio/ target=_blank> Discourse Page</a> and <a href=https://github.com/FYNCH-BIO/ target=_blank> Code Repository</a>";
//	imgsGallery[1].caption = "Organisms exist in complex, dynamically changing environments that shape their evolved phenotype. We are using multidisciplinary approaches to: 1) interrogate the regulatory mechanisms microbes employ to respond to environmental fluctuations and maintain homeostasis (short-term adaptation), and 2) gain integrated understanding of how phenotype is adapted to specific selective pressures (long-term adaptation). <BR><BR> Recent efforts in the lab have focused on elucidating the regulatory mechanisms controlling a key cellular stress response pathway: the heat shock response in yeast. The heat shock response is an evolutionarily conserved transcriptional program that is induced when cells are exposed to elevated temperatures, with important implications for human health and disease. In collaboration with <a href=http://pincuslab.wi.mit.edu/ target=_blank> David Pincus </a> (Whitehead Institute), we are employing quantitative modeling, synthetic rewiring, biochemistry, and novel microfluidic single-cell approaches to reveal the molecular mechanisms that activate and quantitatively control this regulatory network.<BR><BR> Experiments using growth selection with microbes are integral to probing the relationship between genotype and phenotype, interrogating evolutionary processes, and performing continuous directed evolution of biomolecules. To expand the design and scope of these experiments, we recently invented <a href=https://www.fynchbio.com target=_blank>eVOLVER</a>, a do-it-yourself (DIY), automated continuous culture framework that enables scaling both throughput (>100 vials) and individual programmable control of culture conditions (<a href=_papers/wong-nbt2018.pdf target=_blank>Wong, Mancuso et al, <I> Nat. Biotechnol.</I>, 36 (2018)</a>). eVOLVER is constructed entirely in the lab using highly modular and open-source wetware, hardware, and web-based software to support scalability and reconfigurability. To demonstrate its flexibility, we have applied eVOLVER to enable diverse high-throughput growth experiments, including yeast experimental evolution and growth selections on genome-wide libraries. We are now adapting eVOLVER as a high-throughput platform for continuous molecular evolution and for the study of microbial communities/ecology. Broadly, we aim to make eVOLVER a widely adopted, democratic, and standardizing platform for research by a broad community of users (for more information, see <a href=https://www.fynchbio.com target=_blank> www.fynchbio.com</a>).";

	
	var start = 0;
	imgs = new MudFadeGallery('imgs', 'imgDisplay', imgsGallery, {startNum: start, preload: true, autoplay: 0});
	
	// set the initial captions
	var title = (imgsGallery[0].title) ? imgsGallery[0].title : "";
	var caption = (imgsGallery[0].caption) ? imgsGallery[0].caption : "";
	$("imgDisplay_title").innerHTML = title;
	$("imgDisplay_caption").innerHTML = caption;
	$("imgDisplay").src = imgsGallery[start].image;
}

////////////////////////////////////////////////////////////////////////////////
// EVENTS

Event.observe(window, 'load', init, false);