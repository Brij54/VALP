/*
 * Copyright 2010-2020 M16, Inc. All rights reserved.
 * This software and documentation contain valuable trade
 * secrets and proprietary property belonging to M16, Inc.
 * None of this software and documentation may be copied,
 * duplicated or disclosed without the express
 * written permission of M16, Inc.
 */

package com.rasp.app.resource;

import platform.webservice.BasePossibleValue;
import platform.webservice.Enum;

/*
 ********** This is a generated class Don't modify it.Extend this file for additional functionality **********
 * 
 */
public class ApprovedStatus extends BasePossibleValue {
		public static String ID_PENDING = "PENDING";
		public static String NAME_PENDING = "PENDING";
		public static String ID_APPROVED = "APPROVED";
		public static String NAME_APPROVED = "APPROVED";
		public static String ID_REJECTED = "REJECTED";
		public static String NAME_REJECTED = "REJECTED";
		public ApprovedStatus() {super("APPROVED_STATUS");}
		protected void populate() {
 			add(new Enum(ID_PENDING,NAME_PENDING));
 			add(new Enum(ID_APPROVED,NAME_APPROVED));
 			add(new Enum(ID_REJECTED,NAME_REJECTED));
		}
}