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
	imgsGallery[0].image = "_images/research2.png";
	imgsGallery[0].title = "BUILD-TO-CONTROL";
//	imgsGallery[0].title = "LABORATORY EVOLUTION";
//	imgsGallery[0].title = "EVOLUTIONARY APPROACHES TO REGULATORY CIRCUITS";
	imgsGallery[0].caption = "";
	
	imgsGallery[1] = new Object();
	imgsGallery[1].image = "_images/white.png";
	imgsGallery[1].title = "BUILD-TO-CONTROL";
//	imgsGallery[1].title = "EVOLUTIONARY APPROACHES TO REGULATORY CIRCUITS";
	imgsGallery[1].caption = "A second transformative possibility afforded by synthetic reconstitution is enabling the development of synthetic circuits that can enact precise, instructive control of human cell function. The ability to readily engineer synthetic circuits that instruct mammalian cells to process input signals and convert them into desired output responses would have tremendous technological benefit, ranging from engineering cellular therapies for a host of diseases to programming the self-organization of tissues and organs for regenerative medicine. </P> In particular, gene- and cell-based therapies are poised to revolutionize medicine. However, their broader adoption and impact are limited by an inability to safely and precisely control therapeutic activity. For example, in many clinical trials involving chimeric antigen receptor (CAR) T cells, there have been serious adverse effects, a trend that will only increase as CARs are engineered with enhanced activity for solid tumors and other diseases. It has been proposed that synthetic circuits could be used to precisely control different aspects of therapeutic cell activity to balance potency and toxicity and, in general, provide new capabilities for emerging cellular therapies, such as CAR-T cells for cancer. To help realize this goal, our group has been developing clinically-optimized synthetic biology toolkits that provide robust <I>in vivo</I> activity, clinically-suitable compositions, and easy implementation. We are applying these toolkits to develop customized regulatory circuits in a wide variety of primary human cells, including therapeutic immune cells, to control their functions and empower the next-generation of gene- and cell-based therapies (<a href=_papers/li-science2022.pdf target=_blank>Li, Israni et al, <I> Science </I> 2022</a>; <a href=_papers/zhu-cell2022.pdf target=_blank>Zhu, Liu et al, <I> Cell </I> 2022</a>; <a href=_papers/li-cancercell2022.pdf target=_blank>Li, Wong et al, <I> Cancer Cell </I> 2022</a>).";
//	imgsGallery[1].caption = "Unlike man-made systems, rationalizing the design of cellular regulatory systems requires an understanding of their evolutionary history. While rational design approaches enable unhindered exploration of design principles, deciphering the specific circuit designs that nature is likely to employ depends upon available trajectories for evolutionary change and the mechanisms that select among them. To recreate and direct evolutionary pathways in the laboratory, we have been developing a series of enabling evolution-based technologies. The platform upon which these are built is an automated continuous culture system we invented called <a href=https://www.fynchbio.com target=_blank>eVOLVER</a> (<a href=_papers/wong-nbt2018.pdf target=_blank>Wong, Mancuso et al, <I> Nature Biotechnology </I> 2018</a>;  <a href=https://www.jove.com/t/59652/designing-automated-high-throughput-continuous-cell-growth target=_blank>Heins et al, <I> JoVE </I> 2019</a>). eVOLVER was developed with the goal of bringing precise and programmable culture control to new levels of scale and automation. Achieving this required a reimagination of laboratory hardware design, incorporating modular components and do-it-yourself (DIY) open-source concepts. To our knowledge, eVOLVER is the only system that enables independent, multi-parameter control of conditions across ~hundreds of continuous cultures. eVOLVER opens up new experimental possibilities in systems/synthetic biology, microbial ecology, and laboratory evolution, including for directing the accelerated evolution of defined regulatory components. To that end, we recently made an advance by developing a fully-automated continuous evolution system by pairing eVOLVER with a genetic system for continuous targeted mutagenesis (<a href=_papers/zhong-acssynbio2020.pdf target=_blank>Zhong, Wong et al, <i>ACS Synthetic Biology</i> 2020</a>). These developments set the stage for hands-free, accelerated evolution experiments that can (1) recreate long evolutionary pathways over hundreds of replicates and (2) generate biomolecules and biological circuits with new or radically improved functions. Finally, eVOLVER is an example of the potential of DIY open-sourced frameworks. eVOLVER has been adopted by labs across the world, where it is lowering the barrier (and cost) to implement creative experiments with non-traditional requirements and facilitating collaborative and open development of new hardware frameworks. See eVOLVER <a href=https://www.evolver.bio/ target=_blank> Discourse Page</a> and <a href=https://github.com/FYNCH-BIO/ target=_blank> Code Repository</a>";
//	imgsGallery[1].caption = "Protein aggregation is a hallmark of many diseases, including neurodegeneration. However, it is becoming increasingly clear that protein aggregates also have beneficial functions in many biological processes. By building high-order assemblies of proteins, cells control diverse regulatory functions, including in signal transduction in the human immune system, synaptic regulation and memory, and RNA regulation in stress response. Neither role – pathological or functional – is well understood, in large part, due to a lack of tools to study these phenomena in cells. Motivated by this challenge, we applied synthetic biology to develop a genetic tool allowing high-throughput sensing and control of protein aggregation states in live cells (<a href=_papers/newby-cell2017.pdf target=_blank>Newby, Kiriakov, Hallacli et al, <I> Cell </I> 2017</a>). We applied this tool to yeast prions, which are unusual proteins that adopt self-perpetuating conformations that typically take the form of amyloid aggregates. Prions can 'switch' from non-prion to prion (aggregate) conformations, resulting in dramatic changes in protein activity and new cellular phenotypes. Because they are self-perpetuating, prions and their associated phenotypes are inherited in a non-Mendelian fashion. We used our tool to track prion states in live cells, screen for prion mutants that can induce or eliminate prions in a population, and even harness these epigenetic elements of inheritance for synthetic biology applications, notably creating 'anti-prion drives' that heritably cure prions from a population. We have additionally used our technology to screen libraries of RNA-binding proteins (RBPs), primary components of functional and pathological aggregates, to discover aggregation-prone RBPs and modulators of their aggregation. We are now extending this technology to create cellular sensors and controllers of various other functional and disease-associated protein aggregation systems, including proteins that undergo liquid-liquid phase separation (LLPS) in cells, and we ultimately aim to use these elements for synthetic biology to control cellular behavior.";
//	imgsGallery[1].caption = "Biological systems fundamentally operate in variable environments. For example, genetic circuits enable cells to process and respond to environmental changes, and they can be rewired in response to environmental stress to bring about new phenotypic responses. Relatedly, for an organism to survive in fluctuating environments, it must be able to undergo rapid diversification and adapt. <b>Elucidating the molecular mechanisms that govern the interplay between biological systems and environmental changes has broad implications for our understanding of evolution, development, and disease. Additionally, it can provide powerful design strategies to guide the engineering of cellular systems with properties, such as robustness or evolvability, as well as methodologies for evolving new and useful cellular systems.</b> <p>We are developing a number of advanced fluidic technologies for unlocking the study and manipulation of cells in complex, programmable environments. Notably, we have developed a <b>programmable microfluidic platform</b> that leverages microfluidic large-scale integration (<a href=_papers/vega-natchembiol2012.pdf target=_blank><B>Vega et al, <I>Nat Chem Biol</I> 2012</B></a>). Specifically, we fabricate devices with integrated pneumatic valves that allow exquisite control over the flow of liquids and biological content. High-level software is used to program device operations with simple logical commands, making it simple to automate complex fluid functions and abstract experimental routines. We are using these and related technologies, in conjunction with high-resolution imaging, to study and evolve cellular systems in the context of time-dependent environmental changes – these are experiments that are typically beyond the capabilities of traditional biological experimentation. Cellular systems that we are currently interested in include: genetic circuits, stress response networks, protein homeostasis systems, and <b>yeast prions</b>. Originally discovered as the cause of neurodegenerative diseases in mammals, it has recently been suggested that prions can serve as “bet-hedging” elements in fungi to diversify microbial phenotypes and promote survival in fluctuating environments (in collaboration with <a href=http://web.wi.mit.edu/lindquist/pub/ target=_blank>Dr. Susan Lindquist (HHMI/MIT)</a> and <a href=http://jarosz.stanford.edu target=_blank>Dr. Daniel Jarosz (Stanford)</a>). <b>Finally, we are broadly interested in developing and applying our microfluidic and related technologies for cellular engineering and diagnostic applications.</b>";
//	imgsGallery[1].caption = "Microbes display remarkable plasticity in the face of environmental fluctuations and stresses. These plasticity mechanisms can be genetic in nature, e.g., DNA mutations leading to antibiotic resistance in bacteria, or epigenetic, e.g., prion switching in yeast. Conventional microbiological (benchtop) experimentation is rarely able to capture the diversity and dynamics of natural cellular environments. We are developing multiplexed microfluidic systems for programming such environmental conditions and for exploring how they may couple to and drive genetic/phenotypic diversity in microbes and microbial populations. We are also engineering synthetic organisms that can evolve new properties and behaviors within the context of these environmental conditions. Through this work, we aim to gain a better understanding of the regulatory mechanisms by which microbes cope with stress, e.g., antibiotic-evasion techniques, and provide blueprints for evolving new biological systems.";

	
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